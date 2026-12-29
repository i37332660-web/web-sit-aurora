import { net } from "electron";
import { z } from "zod";
import { getXxhashApi } from "../hash/hashStream";

function connectJsonUrl(serverIp) {
  const scheme = serverIp.includes(":443") ? "https" : "http";
  return `${scheme}://${serverIp}/connect.json`;
}

function connectJsonMirrorUrl(serverIp) {
  const slash = serverIp.indexOf("/");
  const host = slash === -1 ? serverIp : serverIp.slice(0, slash);
  const rest = slash === -1 ? "" : serverIp.slice(slash);
  if (!/majestic-files\.net/i.test(host)) return null;
  const mirrorHost = host.replace(/majestic-files\.net/i, "majestic-files.com");
  return connectJsonUrl(`${mirrorHost}${rest}`);
}

const CONNECT_JSON_TIMEOUT_MS = 3e4;

const HashHexSchema = z.string().min(1).max(32).regex(/^[0-9a-f]+$/i, "hash must be hex");

function normalizeXxhash64(hex) {
  return hex.toLowerCase().padStart(16, "0");
}

const ResourceNameSchema = z.string().min(1).max(512).refine((s) => !s.includes("\0"), "name contains NUL byte");

const PartsFileSchema = z.object({
  "part-name": z.array(ResourceNameSchema).min(1).max(1024),
  "part-size": z.array(z.number().int().nonnegative()).min(1).max(1024),
  "part-hash": z.array(HashHexSchema).min(1).max(1024),
  version: z.array(z.number().int()).optional(),
  // LE-чанки частичной верификации (begin/middle/end по 1 МиБ). Для частей
  // >= 3 МиБ это ЕДИНСТВЕННЫЙ способ сверки — `decodeConnectJsonManifest`
  // прокидывает их в `DownloadFile.chunks`. Допускаем отсутствие/пустоту:
  // тогда часть проверяется полным хэшем (как мелкие части и однокусковые).
  "part-hash-begin": z.array(z.string()).optional(),
  "part-hash-middle": z.array(z.string()).optional(),
  "part-hash-end": z.array(z.string()).optional()
});

const THREE_MIB = 3 * 1024 * 1024;

const ConnectFileEntrySchema = z.object({
  name: ResourceNameSchema,
  hash: HashHexSchema,
  size: z.number().int().nonnegative(),
  version: z.number().int().optional(),
  metaSize: z.number().int().nonnegative().optional(),
  "parts-files": z.array(PartsFileSchema).optional()
});

const ConnectJsonSchema = z.object({
  host: z.string().max(256).optional(),
  "shared-project-key": z.string().max(256).optional(),
  "cdn-host": z.string().max(512).optional(),
  earlyAuthProtectedResources: z.boolean().optional(),
  files: z.array(ConnectFileEntrySchema).optional()
});

function pickResourceBaseUrl(connectJsonUrl2, cdnHost) {
  let base;
  if (cdnHost && cdnHost.length > 0) {
    base = cdnHost;
  } else {
    base = connectJsonUrl2.replace(/\/connect\.json$/i, "");
  }
  if (!/^https?:\/\//i.test(base)) {
    base = `https://${base}`;
  }
  if (!base.endsWith("/")) {
    base = `${base}/`;
  }
  return base;
}

function decodeConnectJsonManifest(raw, connectJsonUrl2) {
  const connect = ConnectJsonSchema.parse(raw);
  const base = pickResourceBaseUrl(connectJsonUrl2, connect["cdn-host"]);
  const files = [];
  let droppedParts = 0;
  for (const entry of connect.files ?? []) {
    const partsBlock = entry["parts-files"]?.[0];
    if (partsBlock && partsBlock["part-name"].length > 0) {
      const metaSize = entry.metaSize ?? 0;
      files.push({
        path: `${entry.name}.metadata`,
        url: `${base}${entry.name}.metadata`,
        size: metaSize,
        hash: normalizeXxhash64(entry.hash),
        hashAlgo: "xxhash64",
        ...entry.version !== void 0 ? { resourceVersion: entry.version } : {}
      });
      const names = partsBlock["part-name"];
      const sizes = partsBlock["part-size"];
      const hashes = partsBlock["part-hash"];
      const versions = partsBlock.version;
      const begins = partsBlock["part-hash-begin"];
      const middles = partsBlock["part-hash-middle"];
      const ends = partsBlock["part-hash-end"];
      const len = Math.min(names.length, sizes.length, hashes.length);
      droppedParts += Math.max(names.length, sizes.length, hashes.length) - len;
      for (let i = 0; i < len; i++) {
        const partName = names[i];
        const partSize = sizes[i];
        const partHash = hashes[i];
        const partVersion = versions?.[i];
        if (partName === void 0 || partSize === void 0 || partHash === void 0) {
          droppedParts += 1;
          continue;
        }
        const chunkIdx = i - 1;
        const begin = begins?.[chunkIdx];
        const middle = middles?.[chunkIdx];
        const end = ends?.[chunkIdx];
        const useChunks = partSize >= THREE_MIB && begin !== void 0 && middle !== void 0 && end !== void 0;
        files.push({
          path: `${partName}.resource`,
          url: `${base}${partName}.resource`,
          size: partSize,
          hash: normalizeXxhash64(partHash),
          hashAlgo: "xxhash64",
          ...partVersion !== void 0 ? { resourceVersion: partVersion } : {},
          ...useChunks ? {
            chunks: {
              begin: normalizeXxhash64(begin),
              middle: normalizeXxhash64(middle),
              end: normalizeXxhash64(end)
            }
          } : {}
        });
      }
    } else {
      files.push({
        path: `${entry.name}.resource`,
        url: `${base}${entry.name}.resource`,
        size: entry.size,
        hash: normalizeXxhash64(entry.hash),
        hashAlgo: "xxhash64"
      });
    }
  }
  return {
    connect,
    manifest: { version: "server-connect", files },
    droppedParts
  };
}

async function xxhash64FolderName(input) {
  const api = await getXxhashApi();
  const hex = api.h64ToString(input, 0n);
  const stripped = hex.replace(/^0+/, "");
  return stripped.length > 0 ? stripped : "0";
}

export class ServerConnectError extends Error {
  constructor(reason, message) {
    super(message);
    this.reason = reason;
  }
  reason;
  name = "ServerConnectError";
}

export class ServerConnectService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  async resolve(serverIp, signal) {
    if (serverIp.length === 0) {
      throw new ServerConnectError("parse-error", "serverIp is empty");
    }
    const primary = connectJsonUrl(serverIp);
    const mirror = connectJsonMirrorUrl(serverIp);
    const urls = mirror !== null ? [primary, mirror] : [primary];
    this.deps.logger.info("server-connect: fetching connect.json", { urls });
    const body = await this.fetchWithRetry(urls, signal);
    let parsed;
    try {
      parsed = JSON.parse(body);
    } catch (err) {
      throw new ServerConnectError(
        "parse-error",
        `connect.json is not valid JSON: ${err instanceof Error ? err.message : String(err)}`
      );
    }
    let decoded;
    try {
      decoded = decodeConnectJsonManifest(parsed, primary);
    } catch (err) {
      throw new ServerConnectError(
        "parse-error",
        `connect.json schema mismatch: ${err instanceof Error ? err.message : String(err)}`
      );
    }
    if (decoded.droppedParts > 0) {
      this.deps.logger.warn("server-connect: dropped inconsistent part entries", {
        serverIp,
        droppedParts: decoded.droppedParts
      });
    }
    const sharedKey = decoded.connect["shared-project-key"];
    const serverHash = await xxhash64FolderName(serverIp);
    const sharedHash = sharedKey !== void 0 && sharedKey.length > 0 ? await xxhash64FolderName(sharedKey) : serverHash;
    const skipResources = decoded.connect.earlyAuthProtectedResources === true;
    this.deps.logger.info("server-connect: decoded", {
      serverIp,
      hostIp: decoded.connect.host ?? "",
      serverHash,
      sharedHash,
      skipResources,
      files: decoded.manifest.files.length,
      totalBytes: decoded.manifest.files.reduce((acc, f) => acc + f.size, 0)
    });
    return {
      hostIp: decoded.connect.host ?? "",
      serverHash,
      sharedHash,
      skipResources,
      manifest: decoded.manifest
    };
  }
  /**
   * Качает connect.json с ретраями, ГОНЯЯ каждый хост (`.net` + зеркало
   * `.com`) × каждый транспорт на каждой попытке.
   *
   * Почему два транспорта И два хоста — это load-bearing, НЕ «упрощать»
   * до одного (см. CLAUDE.md §13):
   *   - Electron `net` (Chromium-стек) — то, чем пользуется старый
   *     лаунчер; переживает DPI-обходы (Zapret/GoodbyeDPI), которые
   *     корёжат TLS ClientHello у Node;
   *   - Node `globalThis.fetch` (undici) — переживает ОБРАТНЫЙ провал,
   *     который мы ловили в поле: на части RU/DPI-машин Chromium `net`
   *     периодически таймаутится к `api.majestic-files.net` (холодный
   *     `ERR_CONNECTION_TIMED_OUT`), а Node до того же URL достукивается
   *     нормально (наш masterlist на Node fetch продолжает работать).
   *     WinHTTP и старый лаунчер подтверждают, что хост жив — проблема
   *     стеко-специфичная.
   *
   * `Promise.any` берёт транспорт, ответивший первым, так что здоровый
   * стек выигрывает (~1с) вместо высиживания таймаута мёртвого. Это
   * сознательно НАДЁЖНЕЕ оригинала (один Chromium-стек): аудитория сидит
   * на флакающих линках, где в конкретный момент чёрной дырой может быть
   * любой из стеков.
   *
   * Ретраи: 3 попытки, бэкофф 1с→2с, только когда ОБА транспорта упали
   * транзиентно (network/no-response). Однозначный `http-error` всплывает
   * сразу (сервер реально вернул не-2xx — ретрай не поможет).
   *
   * `signal` (опц.) отменяет всё: in-flight racer'ы абортятся, ретрай-луп и
   * бэкофф обрываются. Саму гонку ×4 это НЕ трогает (§13) — только добавляет
   * возможность каллеру её прервать (юзер жмёт «Отмена» на фазе serverConnect).
   */
  async fetchWithRetry(urls, signal) {
    const MAX_ATTEMPTS = 3;
    const BACKOFF_MS = [1e3, 2e3];
    let lastError;
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      if (signal?.aborted) throw abortError(urls);
      try {
        return await Promise.any(
          urls.flatMap((u) => [this.fetchViaElectronNet(u, signal), this.fetchViaNode(u, signal)])
        );
      } catch (err) {
        if (signal?.aborted) throw abortError(urls);
        lastError = reduceAggregate(err, urls.join(", "));
        if (lastError.reason !== "network-error" && lastError.reason !== "no-response") {
          throw lastError;
        }
        if (attempt < MAX_ATTEMPTS) {
          const delayMs = BACKOFF_MS[attempt - 1] ?? 2e3;
          this.deps.logger.warn(
            "server-connect: retrying connect.json fetch (all hosts/transports failed)",
            {
              urls,
              attempt,
              nextDelayMs: delayMs,
              error: lastError.message
            }
          );
          await sleep(delayMs, signal);
        }
      }
    }
    throw lastError ?? new ServerConnectError("network-error", `connect.json fetch failed: ${urls.join(", ")}`);
  }
  /**
   * GET `url` через глобальный `fetch` Node (undici) — второй гонщик в
   * `fetchWithRetry`. Тот же UA, что у Electron-net-пути. Стек Node идёт
   * мимо всей Chromium-машинерии прокси/сертификатов/QUIC — ровно поэтому
   * он выживает, когда Chromium-путь встаёт колом.
   */
  async fetchViaNode(url, signal) {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      controller.abort();
    }, CONNECT_JSON_TIMEOUT_MS);
    timer.unref();
    const onExternalAbort = () => {
      controller.abort();
    };
    if (signal?.aborted) controller.abort();
    else signal?.addEventListener("abort", onExternalAbort, { once: true });
    try {
      const res = await globalThis.fetch(url, {
        method: "GET",
        headers: { "User-Agent": "MajesticPublicAgent" },
        signal: controller.signal,
        cache: "no-store"
      });
      if (!res.ok) {
        throw new ServerConnectError(
          "http-error",
          `connect.json HTTP ${res.status.toString()} from ${url} (node)`
        );
      }
      const body = await res.text();
      if (body.length === 0) {
        throw new ServerConnectError(
          "no-response",
          `connect.json returned empty body: ${url} (node)`
        );
      }
      return body;
    } catch (err) {
      if (err instanceof ServerConnectError) throw err;
      throw new ServerConnectError(
        "network-error",
        `connect.json node fetch failed: ${err instanceof Error ? err.message : String(err)}`
      );
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onExternalAbort);
    }
  }
  /**
   * GET `url` через модуль `net` Electron (Chromium-стек). Возвращает
   * тело как UTF-8. Кидает `ServerConnectError` на HTTP не-2xx,
   * транспортных ошибках и таймауте. Первый гонщик в `fetchWithRetry`.
   *
   * Форма запроса зеркалит net-адаптер старого лаунчера
   * (`utils/axiosAdapter.js`): `useSessionCookies: false` + no-cache
   * заголовки, чтобы никогда не отдать протухший connect.json из
   * HTTP-кэша Chromium (манифест меняется от релиза к релизу).
   */
  fetchViaElectronNet(url, signal) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(abortError([url]));
        return;
      }
      const request = net.request({ method: "GET", url, useSessionCookies: false });
      request.setHeader("User-Agent", "MajesticPublicAgent");
      request.setHeader("Connection", "keep-alive");
      request.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
      request.setHeader("Pragma", "no-cache");
      request.setHeader("Expires", "0");
      const chunks = [];
      const onExternalAbort = () => {
        request.abort();
      };
      signal?.addEventListener("abort", onExternalAbort, { once: true });
      const cleanup = () => {
        clearTimeout(timer);
        signal?.removeEventListener("abort", onExternalAbort);
      };
      const timer = setTimeout(() => {
        request.abort();
        cleanup();
        reject(new ServerConnectError("network-error", `connect.json fetch timed out: ${url}`));
      }, CONNECT_JSON_TIMEOUT_MS);
      timer.unref();
      request.on("response", (response) => {
        const status = response.statusCode;
        if (status < 200 || status >= 300) {
          response.on("data", () => {
          });
          response.on("end", () => {
            cleanup();
            reject(
              new ServerConnectError(
                "http-error",
                `connect.json HTTP ${status.toString()} from ${url}`
              )
            );
          });
          return;
        }
        response.on("data", (chunk) => {
          chunks.push(chunk);
        });
        response.on("end", () => {
          cleanup();
          const body = Buffer.concat(chunks).toString("utf8");
          if (body.length === 0) {
            reject(
              new ServerConnectError("no-response", `connect.json returned empty body: ${url}`)
            );
            return;
          }
          resolve(body);
        });
        response.on("error", (err) => {
          cleanup();
          reject(new ServerConnectError("network-error", err.message));
        });
      });
      request.on("error", (err) => {
        cleanup();
        reject(new ServerConnectError("network-error", err.message));
      });
      request.on("abort", () => {
        cleanup();
        reject(new ServerConnectError("network-error", `connect.json fetch aborted: ${url}`));
      });
      request.end();
    });
  }
}

function sleep(ms, signal) {
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve();
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    timer.unref();
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

function abortError(urls) {
  return new ServerConnectError(
    "network-error",
    `connect.json fetch aborted by caller: ${urls.join(", ")}`
  );
}

function reduceAggregate(err, url) {
  if (err instanceof ServerConnectError) return err;
  if (err instanceof AggregateError) {
    const errs = err.errors.filter((e) => e instanceof ServerConnectError);
    const retryable = errs.find((e) => e.reason === "network-error" || e.reason === "no-response");
    if (retryable) return retryable;
    if (errs[0]) return errs[0];
    const first = err.errors[0];
    return new ServerConnectError(
      "network-error",
      first instanceof Error ? first.message : String(first)
    );
  }
  return new ServerConnectError(
    "network-error",
    err instanceof Error ? err.message : `connect.json fetch failed: ${url}`
  );
}
