import { statfs } from "node:fs/promises";
import { isAbsolute } from "node:path";
import { mirrorUrl } from "../../shared/env/cdn";
import { discardTemp, fileSizeOrNull, tempPathFor } from "../game/launchConfig";
import { resolveSafePath } from "../security/resolveSafePath";
import { classifyFile, DownloadTaskError, fetchFile } from "./fetchFile";

const CONCURRENCY = 6;

const PROGRESS_THROTTLE_MS = 300;

const DOWNLOAD_LOG_INTERVAL_MS = 2e3;

const MIN_FREE_SPACE_BUFFER = 2 * 1024 * 1024 * 1024;

const MAX_FILE_ATTEMPTS = 4;

function isMirrorRetryableHttp(err) {
  if (err.reason !== "http-status" || err.status === void 0) return false;
  const s = err.status;
  return s === 404 || s === 408 || s === 425 || s === 429 || s >= 500;
}

export class DownloadService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  progressListeners = /* @__PURE__ */ new Set();
  completionListeners = /* @__PURE__ */ new Set();
  currentRun = null;
  /**
   * Были ли в ПОСЛЕДНЕМ ране ошибки скачивания (ретраи/фейлы попыток), даже
   * если ран в итоге успешен. Читает `GameService` после манифест-фазы:
   * ориг на любой ошибке своего downloader'а взводит `needResourceCheck`
   * (`download.js:1060`) — клиент в игре сам перепроверяет ресурсы. Флаг
   * пер-рановый (сбрасывается в `executeRun`); раны сериализованы слотом
   * `currentRun`, так что чтение сразу после completion атрибуцию не путает.
   */
  runHadErrors = false;
  lastRunHadErrors() {
    return this.runHadErrors;
  }
  /**
   * Запускает ран и возвращает handle с completion-промисом именно ЭТОГО
   * рана. Раньше терминальный итог узнавали только подпиской на onComplete,
   * но это общая шина: если в момент подписки жив ЧУЖОЙ ран (классика — Play
   * вытесняет пользовательскую установку мода), новый start() отменяет его,
   * и 'cancelled' СТАРОГО рана прилетал всем подписчикам разом — «ждун»
   * нового рана принимал его за своё, запуск тихо уходил в idle, а реальная
   * закачка продолжалась осиротевшей. Пер-рановый промис убирает слепую
   * атрибуцию; синхронный итог (полностью закэшированный манифест,
   * invalid-input) покрыт тоже — промис существует до начала работы рана.
   *
   * Сам промис `start()` резолвится на СТАРТЕ рана, не на завершении;
   * завершение — `handle.completion` (плюс прежние onProgress/onComplete
   * события для IPC-подписчиков).
   *
   * `headers` вешаются на каждый файловый fetch рана (файловый роут Mods API
   * ждёт тот же bearer + x-* набор, что и его JSON-роуты). Сознательно НЕ
   * часть общего `DownloadManifest`: тот ходит через IPC и попадает в логи —
   * bearer-токену нельзя ни туда, ни туда.
   */
  async start(input) {
    if (!isAbsolute(input.destRoot)) {
      const completion = {
        ok: false,
        reason: "invalid-input",
        message: `destRoot must be absolute, got: ${input.destRoot}`
      };
      this.emitCompletion(completion);
      return { completion: Promise.resolve(completion) };
    }
    while (this.currentRun !== null) {
      const previous = this.currentRun;
      previous.abort.abort();
      await previous.runner;
    }
    const abort = new AbortController();
    const runner = this.executeRun(
      input.manifest,
      input.destRoot,
      abort,
      input.headers,
      input.urlSigner
    ).catch((err) => {
      this.runHadErrors = true;
      this.deps.logger.error("download run rejected unexpectedly", {
        error: err instanceof Error ? err.message : String(err)
      });
      const completion = {
        ok: false,
        reason: "network",
        message: err instanceof Error ? err.message : String(err)
      };
      this.emitCompletion(completion);
      return completion;
    });
    const run = { abort, runner };
    this.currentRun = run;
    void run.runner.finally(() => {
      const slot = this.currentRun;
      if (slot === run) this.currentRun = null;
    });
    return { completion: run.runner };
  }
  async cancel() {
    const run = this.currentRun;
    if (run === null) return;
    run.abort.abort();
    await run.runner;
  }
  onProgress(cb) {
    this.progressListeners.add(cb);
    return () => {
      this.progressListeners.delete(cb);
    };
  }
  onComplete(cb) {
    this.completionListeners.add(cb);
    return () => {
      this.completionListeners.delete(cb);
    };
  }
  async executeRun(manifest, destRoot, abort, headers, urlSigner) {
    this.runHadErrors = false;
    const finish = (completion) => {
      this.emitCompletion(completion);
      return completion;
    };
    const signal = abort.signal;
    const files = manifest.files;
    const totalFiles = files.length;
    const resolved = [];
    for (const f of files) {
      const r = resolveSafePath(destRoot, f.path);
      if (!r.ok) {
        return finish({
          ok: false,
          reason: "invalid-input",
          failedFile: f.path,
          message: `safePath rejected: ${r.reason}`
        });
      }
      resolved.push({ fullPath: r.path, relPath: f.path });
    }
    let phase = "verify";
    let checkedFiles = 0;
    let requiredBytes = 0;
    let targetBytes = 0;
    const toDownload = [];
    let transferredBytes = 0;
    let committedBytes = 0;
    let inFlightBytes = 0;
    let downloadedFiles = 0;
    let currentFileIndex = 0;
    let currentFilePath = "";
    let lastEmit = 0;
    let lastTransferredBytes = 0;
    let lastLogEmit = 0;
    let lastTime = Date.now();
    const emitProgress = (force) => {
      const now = Date.now();
      if (!force && now - lastEmit < PROGRESS_THROTTLE_MS) return;
      const verifying = phase === "verify";
      const elapsedMs = now - lastTime;
      const deltaBytes = transferredBytes - lastTransferredBytes;
      const bytesPerSecond = verifying || elapsedMs <= 0 ? 0 : deltaBytes * 1e3 / elapsedMs;
      const progressBytes = Math.min(committedBytes + inFlightBytes, targetBytes);
      const remaining = Math.max(0, targetBytes - progressBytes);
      const etaSeconds = bytesPerSecond > 0 ? remaining / bytesPerSecond : null;
      lastEmit = now;
      lastTransferredBytes = transferredBytes;
      lastTime = now;
      const progress = {
        // Фаза проверки: байты скрыты (рендер при verifying их не показывает),
        // бар двигаем по доле проверенных файлов.
        bytesDownloaded: verifying ? 0 : progressBytes,
        bytesTotal: verifying ? 0 : targetBytes,
        fraction: verifying ? totalFiles > 0 ? checkedFiles / totalFiles : 0 : targetBytes > 0 ? progressBytes / targetBytes : 0,
        bytesPerSecond,
        etaSeconds,
        currentFileIndex,
        totalFiles,
        currentFilePath,
        verifying
      };
      for (const listener of this.progressListeners) {
        try {
          listener(progress);
        } catch (err) {
          this.deps.logger.warn("progress listener threw", {
            error: err instanceof Error ? err.message : String(err)
          });
        }
      }
      if (!verifying && (force || now - lastLogEmit >= DOWNLOAD_LOG_INTERVAL_MS)) {
        lastLogEmit = now;
        this.deps.logger.info("download: progress", {
          files: `${downloadedFiles.toString()}/${toDownload.length.toString()}`,
          doneBytes: progressBytes,
          totalBytes: targetBytes,
          pct: targetBytes > 0 ? Math.round(progressBytes / targetBytes * 100) : 100,
          bytesPerSecond: Math.round(bytesPerSecond)
        });
      }
    };
    let classifyNext = 0;
    const classifyWorkers = Array.from(
      { length: Math.min(CONCURRENCY, files.length) },
      async () => {
        for (; ; ) {
          const myIdx = classifyNext++;
          if (myIdx >= files.length) return;
          if (signal.aborted) return;
          const file = files[myIdx];
          const target = resolved[myIdx];
          if (!file || !target) continue;
          currentFileIndex = myIdx;
          currentFilePath = target.relPath;
          const upToDate = await classifyFile(file, target.fullPath, signal, {
            logger: this.deps.logger,
            hashCache: this.deps.hashCache
          });
          if (!upToDate) {
            const tmpSize = await fileSizeOrNull(tempPathFor(target.fullPath));
            const resumable = tmpSize !== null && tmpSize > 0 && tmpSize < file.size ? tmpSize : 0;
            requiredBytes += file.size - resumable;
            targetBytes += file.size;
            toDownload.push(myIdx);
          }
          checkedFiles += 1;
          emitProgress(false);
        }
      }
    );
    await Promise.all(classifyWorkers);
    if (signal.aborted) {
      return finish({ ok: false, reason: "cancelled", message: "aborted" });
    }
    emitProgress(true);
    const manifestBytes = files.reduce((sum, f) => sum + f.size, 0);
    this.deps.logger.info("download: run plan", {
      destRoot,
      totalFiles,
      skipped: totalFiles - toDownload.length,
      toDownload: toDownload.length,
      requiredBytes,
      targetBytes,
      manifestBytes
    });
    if (requiredBytes > 0) {
      try {
        const fsStats = await statfs(destRoot);
        const freeBytes = fsStats.bsize * fsStats.bavail;
        if (freeBytes - MIN_FREE_SPACE_BUFFER < requiredBytes) {
          const fmt = (n) => `${(n / 1024 ** 3).toFixed(1)} ГБ`;
          return finish({
            ok: false,
            reason: "disk-space",
            message: `требуется ~${fmt(requiredBytes)}, свободно ${fmt(freeBytes)}`,
            requiredBytes,
            freeBytes
          });
        }
      } catch (err) {
        this.deps.logger.warn("download: disk-space pre-check failed, skipping", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
    if (toDownload.length === 0) {
      emitProgress(true);
      return finish({ ok: true });
    }
    let signedByUrl = null;
    if (urlSigner !== void 0) {
      const originals = toDownload.map((idx) => files[idx]?.url).filter((u) => u !== void 0);
      try {
        const signed = await urlSigner(originals);
        signedByUrl = /* @__PURE__ */ new Map();
        for (const original of originals) {
          const match = signed.find((s) => s.startsWith(original));
          if (match !== void 0) signedByUrl.set(original, match);
        }
        this.deps.logger.info("download: signed urls applied", {
          requested: originals.length,
          matched: signedByUrl.size
        });
      } catch (err) {
        this.runHadErrors = true;
        return finish({
          ok: false,
          reason: "network",
          message: `cdn-token: ${err instanceof Error ? err.message : String(err)}`
        });
      }
    }
    if (signal.aborted) {
      return finish({ ok: false, reason: "cancelled", message: "aborted" });
    }
    phase = "download";
    lastTime = Date.now();
    lastEmit = 0;
    emitProgress(true);
    let downloadNext = 0;
    const failures = [];
    const recordFailure = (relPath, err) => {
      if (failures.length > 0) return;
      const completion = err instanceof DownloadTaskError ? {
        ok: false,
        reason: err.reason,
        failedFile: relPath,
        message: err.message
      } : {
        ok: false,
        reason: "network",
        failedFile: relPath,
        message: err instanceof Error ? err.message : String(err)
      };
      failures.push(completion);
      if (!signal.aborted) abort.abort();
    };
    const workers = Array.from({ length: Math.min(CONCURRENCY, toDownload.length) }, async () => {
      for (; ; ) {
        const slot = downloadNext++;
        if (slot >= toDownload.length) return;
        if (signal.aborted) return;
        const myIdx = toDownload[slot];
        if (myIdx === void 0) continue;
        const file = files[myIdx];
        const target = resolved[myIdx];
        if (!file || !target) continue;
        currentFileIndex = myIdx;
        currentFilePath = target.relPath;
        emitProgress(false);
        let fileGot = 0;
        const signedUrl = signedByUrl?.get(file.url);
        const baseUrl = signedUrl ?? file.url;
        const mirror = signedUrl !== void 0 ? null : mirrorUrl(file.url);
        let attempt = 0;
        let lastAttemptHost = null;
        for (; ; ) {
          const attemptUrl = attempt % 2 === 1 && mirror !== null ? mirror : baseUrl;
          const attemptHost = new URL(attemptUrl).host;
          if (lastAttemptHost !== null && lastAttemptHost !== attemptHost) {
            await discardTemp(tempPathFor(target.fullPath));
          }
          lastAttemptHost = attemptHost;
          try {
            await fetchFile(
              attemptUrl === file.url ? file : { ...file, url: attemptUrl },
              target.fullPath,
              signal,
              {
                logger: this.deps.logger,
                hashCache: this.deps.hashCache,
                ...headers !== void 0 ? { headers } : {},
                onBytes: (delta) => {
                  transferredBytes += delta;
                  const capped = Math.min(fileGot + delta, file.size);
                  inFlightBytes += capped - fileGot;
                  fileGot = capped;
                  emitProgress(false);
                }
              }
            );
            break;
          } catch (err) {
            if (signal.aborted) return;
            this.runHadErrors = true;
            attempt += 1;
            const retryable = err instanceof DownloadTaskError && (err.reason === "network" || mirror !== null && isMirrorRetryableHttp(err));
            if (retryable && attempt < MAX_FILE_ATTEMPTS) {
              this.deps.logger.warn("download: retrying file (alternating host)", {
                file: target.relPath,
                failedUrl: attemptUrl,
                attempt,
                error: err instanceof Error ? err.message : String(err)
              });
              await abortableDelay(1e3 * attempt, signal);
              if (signal.aborted) return;
              continue;
            }
            recordFailure(target.relPath, err);
            return;
          }
        }
        committedBytes += file.size;
        inFlightBytes -= fileGot;
        downloadedFiles += 1;
      }
    });
    await Promise.all(workers);
    emitProgress(true);
    if (failures.length > 0) {
      const first = failures[0];
      if (first) return finish(first);
    }
    if (signal.aborted) {
      return finish({ ok: false, reason: "cancelled", message: "aborted" });
    }
    return finish({ ok: true });
  }
  emitCompletion(completion) {
    for (const listener of this.completionListeners) {
      try {
        listener(completion);
      } catch (err) {
        this.deps.logger.warn("completion listener threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
}

function abortableDelay(ms, signal) {
  return new Promise((resolve) => {
    if (signal.aborted) {
      resolve();
      return;
    }
    const timer = setTimeout(resolve, ms);
    timer.unref();
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true }
    );
  });
}
