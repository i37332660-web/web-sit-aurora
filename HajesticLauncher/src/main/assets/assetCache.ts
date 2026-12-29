import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rename, stat, unlink, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { app, net, protocol } from "electron";
import { USING_LOCAL_BACKEND } from "../../shared/env/backends";
import { CDN_HOSTS, mirrorUrl } from "../../shared/env/cdn";

export const CDN_CACHE_SCHEME = "cdn";

export function assetCacheDir() {
  return join(app.getPath("userData"), "asset-cache");
}

const FRESH_TTL_MS = 7 * 24 * 60 * 60 * 1e3;

const MAX_IDLE_MS = 60 * 24 * 60 * 60 * 1e3;

const CAP_BYTES = 200 * 1024 * 1024;

const UA = "MajesticPublicAgent";

const CDN_ORIGINS = new Set(
  CDN_HOSTS.map((h) => {
    try {
      return new URL(h).origin;
    } catch {
      return "";
    }
  }).filter((o) => o !== "")
);

const MIME = {
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".ogg": "audio/ogg",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".json": "application/json"
};

function createAssetCache(deps) {
  const now = deps.now ?? Date.now;
  const fetchImpl = deps.fetchImpl ?? ((url) => net.fetch(url, { headers: { "User-Agent": UA } }));
  const inflight = /* @__PURE__ */ new Map();
  function cacheFileFor(upstream) {
    const key = createHash("sha256").update(upstream).digest("hex");
    const rawExt = extname(new URL(upstream).pathname);
    const ext = /^\.[a-z0-9]{1,8}$/i.test(rawExt) ? rawExt.toLowerCase() : "";
    return {
      file: join(deps.cacheDir, key + ext),
      contentType: MIME[ext] ?? "application/octet-stream"
    };
  }
  async function resolve(rawUrl) {
    const upstream = parseUpstream(rawUrl);
    if (upstream === null) return errorResponse(403, "forbidden");
    const { file, contentType } = cacheFileFor(upstream);
    const st = await statSafe(file);
    if (st !== null) {
      const fresh = now() - st.mtimeMs < FRESH_TTL_MS;
      const buf2 = await readFileSafe(file);
      if (buf2 !== null) {
        if (!fresh) void fetchAndStore(upstream, file);
        return bytesResponse(buf2, contentType);
      }
    }
    const buf = await fetchAndStore(upstream, file);
    if (buf === null) return errorResponse(502, "bad gateway");
    return bytesResponse(buf, contentType);
  }
  function fetchAndStore(upstream, file) {
    const existing = inflight.get(file);
    if (existing) return existing;
    const run = fetchAndWrite(upstream, file).finally(() => inflight.delete(file));
    inflight.set(file, run);
    return run;
  }
  async function fetchAndWrite(upstream, file) {
    const buf = await fetchBytes(upstream);
    if (buf === null) return null;
    try {
      await mkdir(deps.cacheDir, { recursive: true });
      const tmp = `${file}.tmp`;
      await writeFile(tmp, buf);
      await rename(tmp, file);
      return buf;
    } catch (err) {
      deps.logger.warn("asset-cache: write failed", {
        file,
        error: err instanceof Error ? err.message : String(err)
      });
      return null;
    }
  }
  async function fetchBytes(upstream) {
    const primary = await tryFetchBytes(upstream);
    if (primary !== null) return primary;
    const mirror = mirrorUrl(upstream);
    return mirror !== null ? await tryFetchBytes(mirror) : null;
  }
  async function tryFetchBytes(url) {
    let res;
    try {
      res = await fetchImpl(url);
    } catch (err) {
      deps.logger.warn("asset-cache: upstream fetch failed", {
        url,
        error: err instanceof Error ? err.message : String(err)
      });
      return null;
    }
    if (!res.ok) return null;
    let buf;
    try {
      buf = Buffer.from(await res.arrayBuffer());
    } catch (err) {
      deps.logger.warn("asset-cache: body read failed", {
        url,
        error: err instanceof Error ? err.message : String(err)
      });
      return null;
    }
    if (buf.length === 0) {
      deps.logger.warn("asset-cache: empty body, skipping", { url });
      return null;
    }
    return buf;
  }
  async function prune() {
    let names;
    try {
      names = await readdir(deps.cacheDir);
    } catch {
      return;
    }
    const removals = [];
    const remove = (path) => {
      removals.push(unlink(path).catch(() => void 0));
    };
    const live = [];
    let total = 0;
    const t = now();
    for (const name of names) {
      const path = join(deps.cacheDir, name);
      if (name.endsWith(".tmp")) {
        remove(path);
        continue;
      }
      const st = await statSafe(path);
      if (st === null) continue;
      if (t - st.mtimeMs > MAX_IDLE_MS) {
        remove(path);
        continue;
      }
      live.push({ path, mtimeMs: st.mtimeMs, size: st.size });
      total += st.size;
    }
    if (total > CAP_BYTES) {
      live.sort((a, b) => a.mtimeMs - b.mtimeMs);
      for (const entry of live) {
        if (total <= CAP_BYTES) break;
        remove(entry.path);
        total -= entry.size;
      }
    }
    await Promise.all(removals);
  }
  async function warm(httpsUrl) {
    const upstream = validateCdnUpstream(httpsUrl);
    if (upstream === null) return;
    const { file } = cacheFileFor(upstream);
    const st = await statSafe(file);
    if (st !== null && now() - st.mtimeMs < FRESH_TTL_MS) return;
    await fetchAndStore(upstream, file);
  }
  async function warmMany(urls, concurrency = 6) {
    let i = 0;
    const worker = async () => {
      while (i < urls.length) {
        const url = urls[i++];
        if (url === void 0) continue;
        try {
          await warm(url);
        } catch {
        }
      }
    };
    const n = Math.min(Math.max(1, concurrency), urls.length);
    await Promise.all(Array.from({ length: n }, () => worker()));
  }
  return { resolve: resolve, prune, warm, warmMany };
}

export function installAssetCache(deps) {
  const cache = createAssetCache(deps);
  void cache.prune().catch((err) => {
    deps.logger.warn("asset-cache: prune failed", {
      error: err instanceof Error ? err.message : String(err)
    });
  });
  protocol.handle(CDN_CACHE_SCHEME, (request) => cache.resolve(request.url));
  return cache;
}

function parseUpstream(rawUrl) {
  let raw;
  try {
    raw = new URL(rawUrl).searchParams.get("u");
  } catch {
    return null;
  }
  if (raw === null || raw === "") return null;
  return validateCdnUpstream(raw);
}

function validateCdnUpstream(httpsUrl) {
  let parsed;
  try {
    parsed = new URL(httpsUrl);
  } catch {
    return null;
  }
  // A local backend (MAJESTIC_CDN_BASE) is reachable over plain http; every
  // other origin must still be an allowlisted https CDN host.
  if (!CDN_ORIGINS.has(parsed.origin)) return null;
  if (parsed.protocol !== "https:" && !(USING_LOCAL_BACKEND && parsed.protocol === "http:")) return null;
  return parsed.href;
}

function bytesResponse(buf, contentType) {
  return new Response(buf, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      // Кэшируем сами на диске — Chromium-у дублировать не нужно; пусть всегда
      // зовёт хендлер (диск-чтение быстрое), а свежесть решаем мы.
      "Cache-Control": "no-store",
      // SVG/звуки тянутся cross-origin `fetch`'ем (рендерер на localhost/dev →
      // origin `cdn://`); без ACAO fetch не прочитает ответ.
      "Access-Control-Allow-Origin": "*"
    }
  });
}

function errorResponse(status, message) {
  return new Response(message, {
    status,
    headers: { "Access-Control-Allow-Origin": "*" }
  });
}

async function statSafe(path) {
  try {
    const s = await stat(path);
    return { mtimeMs: s.mtimeMs, size: s.size };
  } catch {
    return null;
  }
}

async function readFileSafe(path) {
  try {
    return await readFile(path);
  } catch {
    return null;
  }
}

export function causeMessage(cause) {
  return cause instanceof Error ? cause.message : String(cause);
}
