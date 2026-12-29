import { createReadStream, createWriteStream } from "node:fs";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { commitAtomic, discardTemp, ensureDir, fileSizeOrNull, tempPathFor } from "../game/launchConfig";
import { hashFile, makeHashStream } from "../hash/hashStream";

const IDLE_TIMEOUT_MS = 3e4;

export class DownloadTaskError extends Error {
  constructor(reason, message, status) {
    super(message);
    this.reason = reason;
    this.status = status;
  }
  reason;
  status;
  name = "DownloadTaskError";
}

export async function classifyFile(file, destFullPath, signal, deps) {
  const existingFinalSize = await fileSizeOrNull(destFullPath);
  if (existingFinalSize !== file.size) return false;
  const resourceVersion = file.resourceVersion;
  if (!deps.hashCache.isStale(file.path)) {
    const versionResult = deps.hashCache.checkResourceVersion(file.path, resourceVersion, file.hash);
    if (versionResult === "verified") {
      deps.logger.debug("download: version updated, hash still valid — skip", {
        file: file.path,
        resourceVersion
      });
      return true;
    }
    if (versionResult === "mismatch") {
      deps.logger.info("download: version mismatch with hash mismatch — re-downloading", {
        file: file.path,
        resourceVersion
      });
      return false;
    }
    if (deps.hashCache.isVerified(file.path, file.size, file.hash)) {
      deps.logger.debug("download: cache-hit skip", { file: file.path, size: file.size });
      return true;
    }
  } else {
    deps.logger.info("download: stale file revalidation", { file: file.path });
  }
  try {
    const localHash = await hashFile(destFullPath, file.hashAlgo, signal);
    if (localHash === file.hash.toLowerCase()) {
      deps.hashCache.record(file.path, file.size, localHash, resourceVersion);
      deps.logger.info("download: skipping up-to-date file", { file: file.path, size: file.size });
      return true;
    }
    deps.logger.info("download: hash mismatch, re-downloading", {
      file: file.path,
      expected: file.hash,
      actual: localHash
    });
  } catch (err) {
    deps.logger.warn("download: existing file hash failed, falling through to fetch", {
      file: file.path,
      error: err instanceof Error ? err.message : String(err)
    });
  }
  return false;
}

export async function fetchFile(file, destFullPath, signal, deps) {
  let url;
  try {
    url = new URL(file.url);
  } catch {
    throw new DownloadTaskError("invalid-input", `not a URL: ${file.url}`);
  }
  if (url.protocol !== "https:") {
    throw new DownloadTaskError("invalid-input", `refusing non-https URL: ${url.protocol}`);
  }
  await ensureDir(destFullPath);
  const tmpPath = tempPathFor(destFullPath);
  const existingSize = await fileSizeOrNull(tmpPath);
  if (existingSize !== null && existingSize >= file.size) {
    await discardTemp(tmpPath);
  }
  const resumeFrom = existingSize !== null && existingSize > 0 && existingSize < file.size ? existingSize : 0;
  const headers = { ...deps.headers ?? {} };
  if (resumeFrom > 0) {
    headers["Range"] = `bytes=${resumeFrom.toString()}-`;
    deps.logger.info("download: resuming", {
      file: file.path,
      from: resumeFrom,
      total: file.size
    });
  }
  let response;
  try {
    response = await fetch(file.url, { signal, headers });
  } catch (err) {
    if (signal.aborted) throw new DownloadTaskError("cancelled", "aborted");
    throw new DownloadTaskError("network", err instanceof Error ? err.message : String(err));
  }
  if (signal.aborted) {
    response.body?.cancel().catch(() => {
    });
    throw new DownloadTaskError("cancelled", "aborted");
  }
  if (resumeFrom > 0 && response.status === 200) {
    deps.logger.info("download: server ignored Range, restarting", { file: file.path });
    response.body?.cancel().catch(() => {
    });
    await discardTemp(tmpPath);
    return fetchFile(file, destFullPath, signal, deps);
  }
  if (response.status !== 200 && response.status !== 206) {
    response.body?.cancel().catch(() => {
    });
    throw new DownloadTaskError(
      "http-status",
      `HTTP ${response.status.toString()} for ${file.url}`,
      response.status
    );
  }
  if (!response.body) {
    throw new DownloadTaskError("network", "response had no body");
  }
  const hasher = await makeHashStream(file.hashAlgo);
  if (resumeFrom > 0) {
    if (signal.aborted) throw new DownloadTaskError("cancelled", "aborted");
    await prefillFromTemp(hasher, tmpPath, resumeFrom, signal);
  }
  const verifyStream = hasher;
  const idle = new AbortController();
  let idleTimer;
  const bumpIdle = () => {
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      idle.abort();
    }, IDLE_TIMEOUT_MS);
    idleTimer.unref();
  };
  const onRunAbort = () => {
    idle.abort();
  };
  signal.addEventListener("abort", onRunAbort, { once: true });
  let bytesWritten = 0;
  const counter = new ChunkCounter((n) => {
    bytesWritten += n;
    bumpIdle();
    deps.onBytes(n);
  });
  const writer = createWriteStream(tmpPath, { flags: resumeFrom > 0 ? "a" : "w" });
  bumpIdle();
  try {
    const webBody = response.body;
    await pipeline(Readable.fromWeb(webBody), counter, verifyStream, writer, {
      signal: idle.signal
    });
  } catch (err) {
    if (signal.aborted) throw new DownloadTaskError("cancelled", "aborted");
    if (idle.signal.aborted) {
      throw new DownloadTaskError(
        "network",
        `download stalled — no data for ${(IDLE_TIMEOUT_MS / 1e3).toString()}s`
      );
    }
    if (err instanceof DownloadTaskError) throw err;
    const msg = err instanceof Error ? err.message : String(err);
    const reason = /ENOSPC|EACCES|EPERM|EROFS|EDQUOT/.test(msg) ? "disk-error" : "network";
    throw new DownloadTaskError(reason, msg);
  } finally {
    if (idleTimer) clearTimeout(idleTimer);
    signal.removeEventListener("abort", onRunAbort);
  }
  const finalSize = resumeFrom + bytesWritten;
  if (finalSize !== file.size) {
    await discardTemp(tmpPath);
    throw new DownloadTaskError(
      "size-mismatch",
      `expected ${file.size.toString()} bytes, got ${finalSize.toString()}`
    );
  }
  const actualHash = hasher.digestHex();
  if (actualHash !== file.hash.toLowerCase()) {
    await discardTemp(tmpPath);
    if (resumeFrom > 0) {
      deps.logger.warn("download: hash mismatch after resume — retrying fresh", {
        file: file.path,
        expected: file.hash,
        actual: actualHash
      });
      return fetchFile(file, destFullPath, signal, deps);
    }
    throw new DownloadTaskError("hash-mismatch", `expected ${file.hash}, got ${actualHash}`);
  }
  try {
    await commitAtomic(tmpPath, destFullPath);
  } catch (err) {
    throw new DownloadTaskError(
      "disk-error",
      `commit failed: ${err instanceof Error ? err.message : String(err)}`
    );
  }
  deps.hashCache.record(file.path, file.size, actualHash, file.resourceVersion);
  return { bytesWritten };
}

async function prefillFromTemp(hasher, tmpPath, length, signal) {
  const src = createReadStream(tmpPath, { start: 0, end: length - 1 });
  await new Promise((resolve, reject) => {
    const onAbort = () => {
      src.destroy(new Error("aborted"));
    };
    signal.addEventListener("abort", onAbort, { once: true });
    src.on("data", (chunk) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      hasher.prefill(buf);
    });
    src.on("end", () => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    });
    src.on("error", (err) => {
      signal.removeEventListener("abort", onAbort);
      reject(err);
    });
  });
}

class ChunkCounter extends Transform {
  constructor(onChunk) {
    super();
    this.onChunk = onChunk;
  }
  onChunk;
  _transform(chunk, _enc, callback) {
    this.onChunk(chunk.length);
    this.push(chunk);
    callback();
  }
}
