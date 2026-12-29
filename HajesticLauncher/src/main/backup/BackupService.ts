import { createWriteStream } from "node:fs";
import { copyFile, mkdir, readdir, rm, stat } from "node:fs/promises";
import { join } from "node:path";
import { app, net } from "electron";
import { z } from "zod";
import { mirrorUrl } from "../../shared/env/cdn";
import { BACKUP_FOLDER_NAME, EPIC_DRM_EXPECTED_HASH, EPIC_DRM_FILE, MANIFEST_SKIP_LIST, STEAM_DRM_EXPECTED_HASH, STEAM_DRM_FILE } from "../game/drm";
import { LEGACY_DATA_DIR, MP_FILES_FOLDER_NAME } from "../game/launchConfig";
import { hashFile } from "../hash/hashStream";
import { pickReachableUrl } from "../updater/endpoints";

export function multiplayerRoot() {
  return join(app.getPath("appData"), LEGACY_DATA_DIR, MP_FILES_FOLDER_NAME);
}

const BACKUP_MANIFEST_FILE = "update.json";

const BACKUP_CDN_BASES = {
  main: "https://cdn.majestic-files.net/multiplayer/backup/",
  mirror: "https://cdn.majestic-files.com/multiplayer/backup/"
};

const HashHexSchema = z.string().min(1).max(128).regex(/^[a-f0-9]+$/i, "hash must be lowercase hex");

const SafeFilenameSchema = z.string().min(1).max(1024).refine(
  (s) => !s.includes("/") && !s.includes("\\") && !s.includes("..") && !s.includes("\0"),
  "filename must be a plain basename"
);

const SafePartPathSchema = z.string().min(1).max(1024).regex(/^[\w.-]+(?:\/[\w.-]+)*$/, "part filename must be a safe relative path").refine((s) => !s.includes(".."), 'part filename must not contain ".."');

const PartSchema = z.object({
  filename: SafePartPathSchema
});

const FileEntrySchema = z.object({
  filename: SafeFilenameSchema,
  downloadInfo: z.object({
    finalHash: HashHexSchema,
    parts: z.array(PartSchema).min(1).max(64)
  })
});

const BackupManifestWireSchema = z.object({
  files: z.array(FileEntrySchema).max(64)
});

function decodeBackupManifest(raw) {
  const wire = BackupManifestWireSchema.parse(raw);
  const skipSet = new Set(MANIFEST_SKIP_LIST);
  const files = wire.files.filter((f) => !skipSet.has(f.filename));
  return { files };
}

const TRANSIENT_FS_CODES = /* @__PURE__ */ new Set(["EPERM", "EBUSY", "EACCES"]);

const TRANSIENT_FS_RETRY_DELAYS_MS = [250, 250, 500, 500, 1e3, 1e3, 1e3, 1e3];

function isTransientFsError(err) {
  const code = err?.code;
  return typeof code === "string" && TRANSIENT_FS_CODES.has(code);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class BackupService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  async prepare(install, signal) {
    const backupDir = join(multiplayerRoot(), BACKUP_FOLDER_NAME);
    try {
      await mkdir(backupDir, { recursive: true });
    } catch (err) {
      return {
        ok: false,
        reason: "backup-failed",
        message: `cannot create backup folder: ${errMsg(err)}`
      };
    }
    let manifest;
    try {
      const baseUrl = await pickReachableUrl([BACKUP_CDN_BASES.main, BACKUP_CDN_BASES.mirror], {
        probePath: BACKUP_MANIFEST_FILE,
        timeoutMs: 3e3
      });
      if (baseUrl.length === 0) {
        return { ok: false, reason: "backup-failed", message: "no reachable backup CDN" };
      }
      const normalized = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
      this.deps.logger.info("backup: fetching manifest", {
        manifestUrl: `${normalized}${BACKUP_MANIFEST_FILE}`
      });
      const body = await fetchText(`${normalized}${BACKUP_MANIFEST_FILE}`);
      const parsed = JSON.parse(body);
      manifest = { decoded: decodeBackupManifest(parsed), baseUrl: normalized };
    } catch (err) {
      return {
        ok: false,
        reason: "backup-failed",
        message: `manifest fetch / decode failed: ${errMsg(err)}`
      };
    }
    const expectedFiles = /* @__PURE__ */ new Set();
    for (const entry of manifest.decoded.files) {
      if (signal?.aborted) return { ok: false, reason: "backup-failed", message: "cancelled" };
      const destPath = join(backupDir, entry.filename);
      expectedFiles.add(destPath);
      const validation = await this.ensureCdnFile(entry, manifest.baseUrl, destPath, signal);
      if (!validation.ok) return validation;
    }
    const drmResult = await this.ensureDrmHelper(install, backupDir, signal);
    if (!drmResult.ok) return drmResult;
    if (drmResult.destPath) expectedFiles.add(drmResult.destPath);
    await this.cleanup(backupDir, expectedFiles);
    return { ok: true };
  }
  /**
   * Сверяет хэш существующего файла или (пере)качивает его с CDN, если
   * файла нет / хэш не сошёлся. Возвращает `BackupResult`, чтобы
   * вызывающий мог оборваться на первом отказе.
   *
   * Для v1 покрываем только однокусочный случай: единственные multi-part
   * файлы прод-манифеста (`update.rpf`/`update2.rpf`) отфильтрованы ещё на
   * декоде (`MANIFEST_SKIP_LIST`, как у орига), а GTA5.exe бэкенд шлёт
   * одной частью. Сборка из нескольких частей — будущее расширение, если
   * бэкенд начнёт резать не-скипнутые файлы.
   */
  async ensureCdnFile(entry, baseUrl, destPath, signal) {
    const existing = await fileSize(destPath);
    if (existing !== null) {
      try {
        const localHash = await hashFile(destPath, "xxhash64", signal);
        if (localHash === entry.downloadInfo.finalHash.toLowerCase()) {
          this.deps.logger.info("backup: file up-to-date", { filename: entry.filename });
          return { ok: true };
        }
        this.deps.logger.info("backup: hash mismatch, re-downloading", {
          filename: entry.filename,
          expected: entry.downloadInfo.finalHash,
          actual: localHash
        });
      } catch (err) {
        if (signal?.aborted) {
          return { ok: false, reason: "backup-failed", message: "cancelled" };
        }
        this.deps.logger.warn("backup: hash check failed, will re-download", {
          filename: entry.filename,
          error: errMsg(err)
        });
      }
      await this.retryTransientFs(
        () => rm(destPath, { force: true }),
        entry.filename,
        signal
      ).catch(() => void 0);
    }
    if (entry.downloadInfo.parts.length > 1) {
      this.deps.logger.warn("backup: multi-part files not yet supported, using first part only", {
        filename: entry.filename,
        parts: entry.downloadInfo.parts.length
      });
    }
    const part = entry.downloadInfo.parts[0];
    if (!part) {
      return {
        ok: false,
        reason: "backup-failed",
        message: `manifest entry "${entry.filename}" has no parts`
      };
    }
    const url = `${baseUrl}${part.filename}`;
    this.deps.logger.info("backup: downloading", { filename: entry.filename, url });
    try {
      await downloadWithMirror(url, destPath, this.deps.logger, entry.filename, signal);
    } catch (err) {
      return {
        ok: false,
        reason: "backup-failed",
        message: `download of "${entry.filename}" failed: ${errMsg(err)}`
      };
    }
    let finalHash;
    try {
      finalHash = await hashFile(destPath, "xxhash64", signal);
    } catch (err) {
      return {
        ok: false,
        reason: "backup-failed",
        message: `hash of "${entry.filename}" failed: ${errMsg(err)}`
      };
    }
    if (finalHash !== entry.downloadInfo.finalHash.toLowerCase()) {
      await rm(destPath, { force: true }).catch(() => {
      });
      return {
        ok: false,
        reason: "backup-failed",
        message: `hash mismatch for "${entry.filename}": expected ${entry.downloadInfo.finalHash}, got ${finalHash}`
      };
    }
    return { ok: true };
  }
  /**
   * Кладёт в бэкап платформенный DRM-хелпер копией из папки установки
   * GTA юзера. Сверяется с захардкоженным хэшем (Steam: `steam_api64.dll`,
   * Epic: `EOSSDK-Win64-Shipping.dll`) — несовпадение значит, что
   * установка модифицирована (пиратка / обход защиты), и мы отказываем с
   * типизированной ошибкой.
   *
   * Для `custom` / `rockstar` пока скип: у Rockstar DRM устроен иначе и
   * патчер справляется без нашего бэкапа, а кастомные установки —
   * территория самоделок, эталонного хэша для их хелпера у нас нет.
   *
   * Возвращает путь назначения (уходит в `expectedFiles` для cleanup'а)
   * вместе с результатом; без `destPath` — DRM-файл не нужен (rockstar).
   */
  async retryTransientFs(op, label, signal) {
    for (let attempt = 0; ; attempt += 1) {
      try {
        await op();
        return;
      } catch (err) {
        const delayMs = TRANSIENT_FS_RETRY_DELAYS_MS[attempt];
        if (!isTransientFsError(err) || delayMs === void 0 || signal?.aborted === true) {
          throw err;
        }
        this.deps.logger.warn("backup: transient fs error, retrying", {
          label,
          attempt: attempt + 1,
          error: errMsg(err)
        });
        await sleep(delayMs);
      }
    }
  }
  async ensureDrmHelper(install, backupDir, signal) {
    let filename;
    let expectedHash;
    if (install.source === "steam") {
      filename = STEAM_DRM_FILE;
      expectedHash = STEAM_DRM_EXPECTED_HASH;
    } else if (install.source === "epic") {
      filename = EPIC_DRM_FILE;
      expectedHash = EPIC_DRM_EXPECTED_HASH;
    } else {
      return { ok: true };
    }
    const sourcePath = join(install.path, filename);
    const destPath = join(backupDir, filename);
    const srcExists = await fileSize(sourcePath) !== null;
    if (!srcExists) {
      return {
        ok: false,
        reason: "backup-drm-mismatch",
        message: `source "${filename}" not found in GTA folder (${sourcePath})`
      };
    }
    let sourceHash;
    try {
      sourceHash = await hashFile(sourcePath, "xxhash64");
    } catch (err) {
      return {
        ok: false,
        reason: "backup-drm-mismatch",
        message: `cannot hash source "${filename}": ${errMsg(err)}`
      };
    }
    if (sourceHash !== expectedHash) {
      return {
        ok: false,
        reason: "backup-drm-mismatch",
        message: `"${filename}" hash mismatch (expected ${expectedHash}, got ${sourceHash})`
      };
    }
    try {
      await this.retryTransientFs(
        async () => {
          await rm(destPath, { force: true });
          await copyFile(sourcePath, destPath);
        },
        filename,
        signal
      );
    } catch (err) {
      if (signal?.aborted) {
        return { ok: false, reason: "backup-failed", message: "cancelled" };
      }
      return {
        ok: false,
        reason: "backup-failed",
        message: `cannot stage "${filename}": ${errMsg(err)}`
      };
    }
    this.deps.logger.info("backup: DRM helper staged", { filename, source: install.source });
    return { ok: true, destPath };
  }
  /**
   * Сносит из папки бэкапа всё, чего нет в `expected`. Best-effort:
   * отказы уборки логируем, но наружу не тащим.
   */
  async cleanup(backupDir, expected) {
    let entries;
    try {
      entries = await readdir(backupDir, { withFileTypes: true });
    } catch (err) {
      this.deps.logger.warn("backup: cleanup skipped (readdir failed)", { error: errMsg(err) });
      return;
    }
    for (const dirent of entries) {
      const path = join(backupDir, dirent.name);
      if (expected.has(path)) continue;
      try {
        if (dirent.isDirectory()) {
          await rm(path, { recursive: true, force: true });
        } else {
          await rm(path, { force: true });
        }
        this.deps.logger.info("backup: cleaned up stray entry", { path });
      } catch (err) {
        this.deps.logger.warn("backup: cleanup entry failed", { path, error: errMsg(err) });
      }
    }
  }
}

function errMsg(err) {
  return err instanceof Error ? err.message : String(err);
}

async function fileSize(path) {
  try {
    const s = await stat(path);
    return s.isFile() ? s.size : null;
  } catch {
    return null;
  }
}

function fetchText(url) {
  return new Promise((resolve, reject) => {
    const request = net.request({ method: "GET", url });
    request.setHeader("Cache-Control", "no-cache");
    request.setHeader("Pragma", "no-cache");
    const chunks = [];
    const timer = setTimeout(() => {
      request.abort();
      reject(new Error(`fetch timed out: ${url}`));
    }, 1e4);
    timer.unref();
    request.on("response", (response) => {
      const status = response.statusCode;
      if (status < 200 || status >= 300) {
        response.on("data", () => {
        });
        response.on("end", () => {
          clearTimeout(timer);
          reject(new Error(`HTTP ${status.toString()} from ${url}`));
        });
        return;
      }
      response.on("data", (chunk) => {
        chunks.push(chunk);
      });
      response.on("end", () => {
        clearTimeout(timer);
        resolve(Buffer.concat(chunks).toString("utf8"));
      });
      response.on("error", (err) => {
        clearTimeout(timer);
        reject(err);
      });
    });
    request.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    request.end();
  });
}

async function downloadWithMirror(url, destPath, logger, filename, signal) {
  try {
    await downloadToFile(url, destPath, signal);
    return;
  } catch (err) {
    if (signal?.aborted) throw err;
    const mirror = mirrorUrl(url);
    if (mirror === null) throw err;
    logger.warn("backup: primary host failed, retrying via mirror", {
      filename,
      mirror,
      error: errMsg(err)
    });
    await downloadToFile(mirror, destPath, signal);
  }
}

function downloadToFile(url, destPath, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new Error("backup download cancelled"));
      return;
    }
    const request = net.request({ method: "GET", url });
    const writer = createWriteStream(destPath);
    const timer = setTimeout(() => {
      request.abort();
      writer.destroy();
      reject(new Error(`download timed out: ${url}`));
    }, 5 * 6e4);
    timer.unref();
    const onAbort = () => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
      request.abort();
      writer.destroy();
      reject(new Error("backup download cancelled"));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
    const cleanup = () => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
    };
    request.on("response", (response) => {
      const status = response.statusCode;
      if (status < 200 || status >= 300) {
        cleanup();
        request.abort();
        writer.destroy();
        reject(new Error(`HTTP ${status.toString()} from ${url}`));
        return;
      }
      response.on("data", (chunk) => writer.write(chunk));
      response.on("end", () => {
        cleanup();
        writer.end(() => {
          resolve();
        });
      });
      response.on("error", (err) => {
        cleanup();
        writer.destroy();
        reject(err);
      });
    });
    request.on("error", (err) => {
      cleanup();
      writer.destroy();
      reject(err);
    });
    writer.on("error", (err) => {
      cleanup();
      request.abort();
      reject(err);
    });
    request.end();
  });
}
