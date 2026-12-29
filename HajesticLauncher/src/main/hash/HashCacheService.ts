import { mkdir, readFile, rename, stat, unlink, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { app } from "electron";

const FOURTEEN_DAYS = 14 * 24 * 60 * 60 * 1e3;

const STALE_BATCH_SIZE = 250;

function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hashValue(hex) {
  const trimmed = hex.toLowerCase().replace(/^0+/, "");
  return trimmed.length > 0 ? trimmed : "0";
}

function normalizeKey(filePath) {
  return filePath.replaceAll("\\", "/");
}

export class HashCacheService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  /** Весь документ индекса в памяти. `resources` — карта проверок. */
  doc = { resources: {} };
  /** Файлы, не проверявшиеся >14 дней — принудительная ревалидация хэша. */
  staleFiles = /* @__PURE__ */ new Set();
  dirty = false;
  flushTimer = null;
  /**
   * Хвост очереди записей на диск. Дебаунс-таймер и `flush()` (shutdown) могли
   * запускать `writeIndex` ПАРАЛЛЕЛЬНО: оба пишут в один `<path>.tmp`, второй
   * open трункейтит файл под первым писателем, rename первого уносит недописанный
   * микс — на диске битый JSON. Поэтому каждая запись ждёт предыдущую.
   */
  writeQueue = Promise.resolve();
  /** Сколько мс ждать после последнего `record()` перед записью. */
  FLUSH_DEBOUNCE_MS = 1e3;
  /** Путь общего индекса. userData уже консолидирован на прод-каталог (§13.4). */
  indexPath() {
    return join(app.getPath("userData"), "hashMap_v3.json");
  }
  /** Архивное имя, в которое ранний баговый билд переименовывал источник. */
  importedPath() {
    return `${this.indexPath()}.imported`;
  }
  /**
   * Грузит общий индекс. Если самого файла нет, но рядом лежит `.imported`
   * (ранний билд заархивировал его после импорта) — возвращаем каноничное имя,
   * чтобы дальше вести ОДИН рабочий файл. Кривой/отсутствующий → cold start
   * (полный хэш на первом заходе, Fix2 — медленно, но корректно).
   */
  async init() {
    const path = this.indexPath();
    if (!await this.exists(path) && await this.exists(this.importedPath())) {
      try {
        await rename(this.importedPath(), path);
        this.deps.logger.info("hashCache: restored shared index from .imported");
      } catch (err) {
        this.deps.logger.warn("hashCache: .imported restore failed", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
    if (await this.tryLoad(path) || await this.tryLoad(this.importedPath())) {
      this.deps.logger.info("hashCache: loaded shared index", {
        entries: Object.keys(this.doc.resources).length
      });
      return;
    }
    this.doc = { resources: {} };
    this.deps.logger.info("hashCache: cold start (no shared index yet)");
  }
  async exists(path) {
    try {
      await stat(path);
      return true;
    } catch {
      return false;
    }
  }
  async tryLoad(path) {
    let raw;
    try {
      raw = await readFile(path, "utf8");
    } catch {
      return false;
    }
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      this.deps.logger.warn("hashCache: index JSON parse failed", {
        path,
        error: err instanceof Error ? err.message : String(err)
      });
      return false;
    }
    if (!isRecord(parsed) || !isRecord(parsed["resources"])) {
      this.deps.logger.warn("hashCache: index shape mismatch — cold start", { path });
      return false;
    }
    this.doc = parsed;
    this.rebuildStaleSet();
    return true;
  }
  /**
   * Собирает множество stale-файлов: не проверявшиеся >14 дней,
   * без .metadata`
   */
  rebuildStaleSet() {
    const now = Date.now();
    this.staleFiles.clear();
    const staleFiles = Object.entries(this.doc.resources).filter(([fileName, entry]) => {
      if (fileName.includes(".metadata")) return false;
      if (!isRecord(entry)) return false;
      const lastChecked = entry["lastChecked"];
      return typeof lastChecked === "number" && now - lastChecked > FOURTEEN_DAYS;
    }).sort((a, b) => {
      const aTs = isRecord(a[1]) && typeof a[1]["lastChecked"] === "number" ? a[1]["lastChecked"] : 0;
      const bTs = isRecord(b[1]) && typeof b[1]["lastChecked"] === "number" ? b[1]["lastChecked"] : 0;
      return aTs - bTs;
    }).slice(0, STALE_BATCH_SIZE).map(([fileName]) => normalizeKey(fileName));
    this.staleFiles = new Set(staleFiles);
  }
  /** True, если файл помечен для принудительной ревалидации хэша. */
  isStale(filePath) {
    return this.staleFiles.has(normalizeKey(filePath));
  }
  /**
   * Быстрая проверка по версии ресурса (до cache-hit по хэшу).
   * `continue` — версионирование не применяется или версия совпала;
   * `verified` — версия изменилась, но хэш в кэше совпал → файл актуален;
   *` mismatch` — версия изменилась И хэш не совпал → нужна перекачка.
   */
  checkResourceVersion(filePath, resourceVersion, expectedHash) {
    if (resourceVersion === void 0 || resourceVersion < 0) return "continue";
    const key = normalizeKey(filePath);
    const entry = this.doc.resources[key];
    if (!isRecord(entry)) return "continue";
    const cachedVersion = entry["version"];
    if (typeof cachedVersion !== "number") return "continue";
    if (cachedVersion === resourceVersion) return "continue";
    entry["version"] = resourceVersion;
    this.dirty = true;
    this.scheduleFlush();
    const cachedHash = entry["hash"];
    if (typeof cachedHash !== "string" || hashValue(cachedHash) !== hashValue(expectedHash)) {
      return "mismatch";
    }
    return "verified";
  }
  /**
   * True, если общий индекс уже держит проверенную запись под этим путём:
   * размер совпал И хэш совпал по значению (ведущие нули игнорируем — см.
   * `hashValue`). `file.path` — манифестный относительный путь.
   */
  isVerified(filePath, expectedSize, expectedHash) {
    const entry = this.doc.resources[normalizeKey(filePath)];
    if (!isRecord(entry)) return false;
    const size = entry["size"];
    const hash = entry["hash"];
    if (typeof size !== "number" || typeof hash !== "string" || size !== expectedSize) {
      return false;
    }
    return hashValue(hash) === hashValue(expectedHash);
  }
  /**
   * Фиксирует успешную проверку в общий индекс. Ориговые поля существующей
   * записи (`partial`) СОХРАНЯЕМ — не десинхроним ориг. Идемпотентно: перезапись
   * той же записи безвредна, диск дебаунсится.
   */
  record(filePath, size, hash, resourceVersion) {
    const key = normalizeKey(filePath);
    const existing = this.doc.resources[key];
    const next = {
      ...isRecord(existing) ? existing : {},
      size,
      hash: hash.toLowerCase(),
      lastChecked: Date.now()
    };
    if (resourceVersion !== void 0 && resourceVersion >= 0) {
      next["version"] = resourceVersion;
    }
    this.doc.resources[key] = next;
    this.dirty = true;
    this.scheduleFlush();
  }
  /**
   * Полностью сносит общий индекс — in-memory И файл. Под Настройки →
   * «проверить файлы»: следующий запуск переверифицирует ВСЕ файлы с нуля
   * (зеркалит продовый `setForceReverifyFiles(true)`). Сносит общий файл, так
   * что и ориг переходного периода переверифицирует раз — это и есть цель
   * явного «проверить файлы».
   */
  async clear() {
    this.doc = { resources: {} };
    this.staleFiles.clear();
    if (this.flushTimer) {
      clearTimeout(this.flushTimer);
      this.flushTimer = null;
    }
    this.dirty = false;
    try {
      await unlink(this.indexPath());
    } catch {
    }
    this.deps.logger.info("hashCache: cleared shared index (next launch re-verifies all files)");
  }
  /**
   * Немедленно сбрасывает несохранённое на диск. Зовётся из `Shutdown`, чтобы
   * чистый выход не терял записи последней ~секунды, до которых дебаунс-таймер
   * ещё не дошёл.
   */
  async flush() {
    if (this.flushTimer) {
      clearTimeout(this.flushTimer);
      this.flushTimer = null;
    }
    if (this.dirty) {
      this.dirty = false;
      await this.persist();
      return;
    }
    await this.writeQueue;
  }
  scheduleFlush() {
    if (this.flushTimer) clearTimeout(this.flushTimer);
    this.flushTimer = setTimeout(() => {
      this.flushTimer = null;
      this.dirty = false;
      void this.persist().catch((err) => {
        this.dirty = true;
        this.deps.logger.warn("hashCache: debounced flush failed", {
          error: err instanceof Error ? err.message : String(err)
        });
      });
    }, this.FLUSH_DEBOUNCE_MS);
    this.flushTimer.unref();
  }
  /**
   * Единственная точка входа в запись на диск: сериализует конкурентные
   * `writeIndex` через очередь. Отказ предыдущей записи не залипает в хвосте —
   * следующая пробует заново.
   */
  persist() {
    const run = this.writeQueue.then(() => this.writeIndex(this.indexPath()));
    this.writeQueue = run.then(
      () => void 0,
      () => void 0
    );
    return run;
  }
  async writeIndex(path) {
    const tmp = `${path}.tmp`;
    await mkdir(dirname(path), { recursive: true });
    await writeFile(tmp, JSON.stringify(this.doc), "utf8");
    try {
      await rename(tmp, path);
    } catch (err) {
      try {
        await unlink(path);
        await rename(tmp, path);
      } catch {
        throw err instanceof Error ? err : new Error(String(err));
      }
    }
  }
}
