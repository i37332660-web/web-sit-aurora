import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, readdir, readFile, rename, rm, stat, statfs, writeFile } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";
import { pipeline } from "node:stream/promises";
import { DISK_PATTERN } from "../../../shared/game/gameFolder.constants";
import { ensureWritableDir } from "../../platform/acl";
import { gameFolderFor } from "./GameFolderService";

const MIN_FREE_SPACE_BUFFER = 2 * 1024 * 1024 * 1024;

const PROGRESS_THROTTLE_MS = 250;

export class GameMigrationService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  inProgress = false;
  cancelRequested = false;
  abort = null;
  listeners = /* @__PURE__ */ new Set();
  isInProgress() {
    return this.inProgress;
  }
  onProgress(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  /**
   * Прикинуть переключение на `toDisk`: есть ли на текущем диске игровые
   * файлы, сколько они весят и влезут ли на целевой. Read-only — рендерер
   * по этому выбирает между простым `setDisk` и предложением миграции.
   * `fits` считает только байты, которых ещё НЕТ на целевом диске
   * (наследование резюма) — рендерер жёстко блокирует кнопку
   * подтверждения по этому флагу, и ретрай с наполовину готовой копией
   * не должен ложно отбиваться.
   */
  async plan(toDiskRaw) {
    const empty = { filesExist: false, totalBytes: 0, freeBytes: null, fits: true };
    const toDisk = toDiskRaw.toUpperCase();
    const fromDisk = this.deps.gameFolder.getSelectedDisk();
    if (fromDisk === null || !DISK_PATTERN.test(toDisk) || fromDisk === toDisk) {
      return empty;
    }
    const fromRoot = gameFolderFor(fromDisk);
    if (!await this.isDirectory(fromRoot)) return empty;
    const files = await this.walk(fromRoot);
    if (files.length === 0) return empty;
    const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
    const byTopDir = /* @__PURE__ */ new Map();
    for (const file of files) {
      const top = file.rel.split(sep)[0] ?? file.rel;
      byTopDir.set(top, (byTopDir.get(top) ?? 0) + file.size);
    }
    this.deps.logger.debug("migration plan breakdown", {
      fromRoot,
      totalGb: fmtGb(totalBytes),
      dirs: Object.fromEntries(
        [...byTopDir.entries()].map(([dir, bytes]) => [dir, `${fmtGb(bytes)} GB`])
      )
    });
    const { remaining } = await this.splitAlreadyCopied(files, gameFolderFor(toDisk));
    const requiredBytes = remaining.reduce((sum, f) => sum + f.size, 0);
    const freeBytes = await this.probeFree(`${toDisk}\\`);
    const fits = freeBytes === null ? true : freeBytes - MIN_FREE_SPACE_BUFFER >= requiredBytes;
    return { filesExist: true, totalBytes, freeBytes, fits };
  }
  /**
   * Запустить миграцию и переключить активный диск. Резолвится в КОНЦЕ
   * переноса — прогресс стримится через `onProgress`. Single-flight.
   */
  async start(toDiskRaw) {
    if (this.inProgress) {
      return { ok: false, reason: "in-progress", message: "migration already running" };
    }
    const toDisk = toDiskRaw.toUpperCase();
    if (!DISK_PATTERN.test(toDisk)) {
      return { ok: false, reason: "invalid-disk", message: `not a disk letter: ${toDiskRaw}` };
    }
    const fromDisk = this.deps.gameFolder.getSelectedDisk();
    if (fromDisk === null || fromDisk === toDisk) {
      return this.finalize(toDisk, false);
    }
    this.inProgress = true;
    this.cancelRequested = false;
    this.abort = new AbortController();
    try {
      return await this.run(fromDisk, toDisk);
    } finally {
      this.inProgress = false;
      this.cancelRequested = false;
      this.abort = null;
    }
  }
  /**
   * Запросить отмену. Стрим текущего файла обрывается сразу (откат
   * удаляет частичные файлы на целевом диске, так что рваная запись не
   * выживет); после этого `start()` резолвится с `cancelled`.
   */
  cancel() {
    if (!this.inProgress) return;
    this.cancelRequested = true;
    this.abort?.abort();
  }
  /**
   * Маркер crash-resume от прошлой сессии. Считается только
   * `in_progress` (паритет с оригом): явный сбой оставляет свой файл
   * для диагностики, но авто-резюмиться на буте не должен.
   */
  async pending() {
    if (this.inProgress) return null;
    const state = await this.loadState();
    if (state?.status !== "in_progress") return null;
    return { fromDisk: state.fromDisk, toDisk: state.toDisk };
  }
  // ── Основной поток ─────────────────────────────────────────────────
  async run(fromDisk, toDisk) {
    const fromRoot = gameFolderFor(fromDisk);
    const toRoot = gameFolderFor(toDisk);
    if (!await this.isDirectory(fromRoot)) {
      this.deps.logger.info("migration: source missing, switching without copy", { fromRoot });
      return this.finalize(toDisk, false);
    }
    await this.persistState({ version: 1, status: "in_progress", fromDisk, toDisk, updatedAt: 0 });
    const destReady = await ensureWritableDir(toRoot, {
      logger: this.deps.logger,
      sudoExec: this.deps.sudoExec
    });
    if (!destReady) {
      this.deps.logger.warn("migration: destination not writable", { toRoot });
      await this.persistFailed(fromDisk, toDisk);
      return {
        ok: false,
        reason: "dest-not-writable",
        message: `cannot prepare ${toRoot}`
      };
    }
    const files = await this.walk(fromRoot);
    const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
    const split = await this.splitAlreadyCopied(files, toRoot);
    let copiedBytes = split.copiedBytes;
    const remaining = split.remaining;
    const requiredBytes = remaining.reduce((sum, f) => sum + f.size, 0);
    const freeBytes = await this.probeFree(toRoot);
    if (freeBytes !== null && freeBytes - MIN_FREE_SPACE_BUFFER < requiredBytes) {
      await this.persistFailed(fromDisk, toDisk);
      return {
        ok: false,
        reason: "disk-space",
        message: `need ~${fmtGb(requiredBytes)} GB, free ${fmtGb(freeBytes)} GB`,
        requiredBytes,
        freeBytes
      };
    }
    this.deps.logger.info("migration: starting copy", {
      fromRoot,
      toRoot,
      totalBytes,
      alreadyCopied: copiedBytes,
      remainingFiles: remaining.length
    });
    const startedAt = Date.now();
    let lastEmit = 0;
    this.emitProgress(copiedBytes, totalBytes, startedAt);
    const signal = this.abort?.signal;
    for (const file of remaining) {
      if (this.cancelRequested) return this.rollbackCancelled(toRoot, remaining);
      const dest = join(toRoot, file.rel);
      try {
        await mkdir(dirname(dest), { recursive: true });
        const rs = createReadStream(join(fromRoot, file.rel));
        rs.on("data", (chunk) => {
          copiedBytes += chunk.length;
          const now = Date.now();
          if (now - lastEmit > PROGRESS_THROTTLE_MS) {
            lastEmit = now;
            this.emitProgress(copiedBytes, totalBytes, startedAt);
          }
        });
        await pipeline(rs, createWriteStream(dest), signal ? { signal } : {});
      } catch (err) {
        if (signal?.aborted === true) return this.rollbackCancelled(toRoot, remaining);
        await this.persistFailed(fromDisk, toDisk);
        this.deps.logger.error("migration: copy failed", { file: file.rel, error: errMsg(err) });
        return {
          ok: false,
          reason: "copy-failed",
          message: `${file.rel}: ${errMsg(err)}`
        };
      }
    }
    this.emitProgress(copiedBytes, totalBytes, startedAt);
    try {
      await rm(fromRoot, { recursive: true, force: true });
    } catch (err) {
      this.deps.logger.warn("migration: failed to remove source folder", {
        fromRoot,
        error: errMsg(err)
      });
    }
    return this.finalize(toDisk, true);
  }
  /** Переключить активный диск; при успехе снести crash-resume маркер. */
  async finalize(toDisk, migrated) {
    const switched = await this.deps.gameFolder.setDisk(toDisk);
    if (!switched.ok) {
      const fromDisk = this.deps.gameFolder.getSelectedDisk();
      if (fromDisk !== null) await this.persistFailed(fromDisk, toDisk);
      return {
        ok: false,
        reason: "switch-failed",
        message: `setDisk(${toDisk}) rejected: ${switched.error}`
      };
    }
    await this.clearState();
    this.deps.logger.info("migration: completed", { toDisk, migrated });
    return { ok: true, migrated };
  }
  /**
   * Откат при отмене, ограниченный файлами, которые мог записать ЭТОТ
   * запуск (`attempted` = список remaining, включая оборванный текущий
   * файл). Унаследованное содержимое целевого диска — прогресс
   * крашнувшейся прошлой сессии, доехавшие файлы неудачной попытки,
   * кэш прод-лаунчера — выживает, и поздний ретрай сохраняет фору.
   * Ориг здесь сносит весь целевой корень; почему мы отступаем — см.
   * докблок класса. Пустые каталоги остаются — безвредно,
   * переиспользуются при ретрае.
   */
  async rollbackCancelled(toRoot, attempted) {
    for (const file of attempted) {
      try {
        await rm(join(toRoot, file.rel), { force: true });
      } catch (err) {
        this.deps.logger.warn("migration: rollback delete failed", {
          file: file.rel,
          error: errMsg(err)
        });
      }
    }
    await this.clearState();
    this.deps.logger.info("migration: cancelled by user, partial copy rolled back", {
      toRoot,
      rolledBack: attempted.length
    });
    return { ok: false, reason: "cancelled" };
  }
  // ── Файловые хелперы ───────────────────────────────────────────────
  /**
   * Итеративный обход исходника. Нечитаемые каталоги / не-stat'ящиеся
   * файлы логируются и ПРОПУСКАЮТСЯ (паритет с оригом) — одна битая
   * запись не должна блокировать перенос 40 ГБ здорового кэша.
   */
  async walk(root) {
    const out = [];
    const stack = [root];
    while (stack.length > 0) {
      const dir = stack.pop();
      if (dir === void 0) break;
      let entries;
      try {
        entries = await readdir(dir, { withFileTypes: true });
      } catch (err) {
        this.deps.logger.warn("migration: readdir failed, skipping dir", {
          dir,
          error: errMsg(err)
        });
        continue;
      }
      for (const entry of entries) {
        const abs = join(dir, entry.name);
        if (entry.isDirectory()) {
          stack.push(abs);
        } else if (entry.isFile()) {
          try {
            const fileStat = await stat(abs);
            out.push({ rel: relative(root, abs), size: fileStat.size });
          } catch (err) {
            this.deps.logger.warn("migration: stat failed, skipping file", {
              file: abs,
              error: errMsg(err)
            });
          }
        }
      }
    }
    return out;
  }
  /**
   * Делит список исходника на «уже на целевом диске» (совпал размер —
   * наследование резюма от крашнувшейся/неудачной попытки) и «ещё
   * копировать». Та же проверка целостности только-по-размеру, что
   * ориг гоняет по журналу copiedRels. Используется и в `plan()`
   * (точный `fits`), и в `run()`.
   */
  async splitAlreadyCopied(files, toRoot) {
    let copiedBytes = 0;
    const remaining = [];
    for (const file of files) {
      try {
        const destStat = await stat(join(toRoot, file.rel));
        if (destStat.isFile() && destStat.size === file.size) {
          copiedBytes += file.size;
          continue;
        }
      } catch {
      }
      remaining.push(file);
    }
    return { copiedBytes, remaining };
  }
  async isDirectory(path) {
    try {
      return (await stat(path)).isDirectory();
    } catch {
      return false;
    }
  }
  /** Свободные байты по `path`, либо `null` когда statfs недоступен. */
  async probeFree(path) {
    try {
      const stats = await statfs(path);
      return stats.bsize * stats.bavail;
    } catch (err) {
      this.deps.logger.warn("migration: statfs failed, skipping space check", {
        path,
        error: errMsg(err)
      });
      return null;
    }
  }
  // ── Прогресс ───────────────────────────────────────────────────────
  emitProgress(copiedBytes, totalBytes, startedAt) {
    const elapsedSec = Math.max(1e-3, (Date.now() - startedAt) / 1e3);
    const progress = {
      copiedBytes,
      totalBytes,
      fraction: totalBytes > 0 ? Math.min(1, copiedBytes / totalBytes) : 0,
      bytesPerSecond: copiedBytes / elapsedSec
    };
    for (const listener of this.listeners) {
      try {
        listener(progress);
      } catch (err) {
        this.deps.logger.warn("migration: progress listener threw", { error: errMsg(err) });
      }
    }
  }
  // ── Маркер crash-resume ────────────────────────────────────────────
  async loadState() {
    try {
      const raw = JSON.parse(await readFile(this.deps.stateFilePath, "utf8"));
      if (!isMigrationState(raw)) return null;
      return raw;
    } catch {
      return null;
    }
  }
  /** Квази-атомарная запись: tmp + rename, полузаписанного маркера не бывает. */
  async persistState(state) {
    const path = this.deps.stateFilePath;
    try {
      const tmp = `${path}.tmp`;
      await writeFile(tmp, JSON.stringify({ ...state, updatedAt: Date.now() }), "utf8");
      await rename(tmp, path);
    } catch (err) {
      this.deps.logger.warn("migration: state persist failed", { path, error: errMsg(err) });
    }
  }
  async persistFailed(fromDisk, toDisk) {
    await this.persistState({ version: 1, status: "failed", fromDisk, toDisk, updatedAt: 0 });
  }
  async clearState() {
    try {
      await rm(this.deps.stateFilePath, { force: true });
    } catch (err) {
      this.deps.logger.warn("migration: state clear failed", { error: errMsg(err) });
    }
  }
}

function isMigrationState(raw) {
  if (typeof raw !== "object" || raw === null) return false;
  const r = raw;
  return r["version"] === 1 && (r["status"] === "in_progress" || r["status"] === "failed") && typeof r["fromDisk"] === "string" && DISK_PATTERN.test(r["fromDisk"]) && typeof r["toDisk"] === "string" && DISK_PATTERN.test(r["toDisk"]);
}

function errMsg(err) {
  return err instanceof Error ? err.message : String(err);
}

function fmtGb(bytes) {
  return (bytes / 1024 / 1024 / 1024).toFixed(1);
}
