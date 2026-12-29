import { stat } from "node:fs/promises";
import { isAbsolute, join } from "node:path";
import { OLD_LAUNCHER_REG_GTA_PATH, OLD_LAUNCHER_REG_PATH } from "../../shared/game/gameFolder.constants";
import { readRegSz } from "../platform/winRegistry";
import { detectRegistryInstall } from "./detectRegistry";
import { detectSteamInstall } from "./detectSteam";

const PREFS_KEY = "gameInstall.persisted";

const GTA5_EXE = "GTA5.exe";

const GTA5_ENHANCED_EXE = "GTA5_Enhanced.exe";

const LEGACY_MARKER_RPF = "x64j.rpf";

const MIN_GTA5_EXE_SIZE = 10 * 1024 * 1024;

const MAX_GTA5_EXE_SIZE = 1024 * 1024 * 1024;

export class GameInstallService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  listeners = /* @__PURE__ */ new Set();
  cached = null;
  cacheLoaded = false;
  /**
   * Прогнать детекторы установок. Источники в порядке приоритета:
   *   1. Steam через `libraryfolders.vdf` (`detectSteamInstall`);
   *   2. реестровые ключи магазинов — Steam-фоллбэк / RGL / Epic
   *      (`detectFromRegistry`, 1:1 с ориг `findGTA`);
   *   3. путь GTA из реестра старого лаунчера (`detectFromOldLauncher`,
   *      для мигрирующих с прода).
   * Кандидаты дедупятся по пути. Порядок в массиве = приоритет: вызывающий
   * (`GameService`) берёт верхний, если сохранённой установки ещё нет.
   *
   * Возвращает мутабельный массив, чтобы чисто проходить через output-тип
   * zod'овского `z.array(...)` (тот же трейд-офф, что у
   * `MasterlistSnapshot.servers`).
   */
  async detect() {
    const found = [];
    const steam = await detectSteamInstall(this.deps.logger);
    if (steam !== null) found.push(steam);
    const fromRegistry = await this.detectFromRegistry();
    if (fromRegistry !== null && !found.some((c) => samePath(c.path, fromRegistry.path))) {
      found.push(fromRegistry);
    }
    const fromOld = await this.detectFromOldLauncher();
    if (fromOld !== null && !found.some((c) => samePath(c.path, fromOld.path))) {
      found.push(fromOld);
    }
    this.deps.logger.info("game install detection complete", {
      candidates: found.length,
      sources: found.map((c) => c.source)
    });
    return found;
  }
  /**
   * GTA из реестровых ключей магазинов (Steam-фоллбэк / RGL / Epic), 1:1 с
   * ориг `findGTA`. Переиспользует `readRegSz` (чтение через `reg.exe`) и
   * `this.validate` — детектор сам ничего не читает с диска/реестра.
   */
  detectFromRegistry() {
    return detectRegistryInstall(
      (rootKey, valueName) => readRegSz(rootKey, valueName, this.deps.logger),
      (path) => this.validate(path),
      this.deps.logger
    );
  }
  /** Путь GTA из реестра старого лаунчера (`gta_v_path`), если он валиден. */
  async detectFromOldLauncher() {
    const path = await readRegSz(OLD_LAUNCHER_REG_PATH, OLD_LAUNCHER_REG_GTA_PATH, this.deps.logger);
    if (path === null) return null;
    const valid = await this.validate(path);
    if (!valid.ok) {
      this.deps.logger.info("game install: old-launcher gta_v_path invalid, skipping", {
        reason: valid.reason
      });
      return null;
    }
    return { source: "custom", path };
  }
  /**
   * Валидация пути без персиста. Рендерер зовёт это, когда юзер вводит
   * свой путь — фидбек валидации показывается до подтверждения.
   */
  async validate(path) {
    if (typeof path !== "string" || path.length === 0) {
      return { ok: false, reason: "invalid-input" };
    }
    if (path.includes("\0")) {
      return { ok: false, reason: "invalid-input" };
    }
    if (!isAbsolute(path)) {
      return { ok: false, reason: "invalid-input" };
    }
    let dirStat;
    try {
      dirStat = await stat(path);
    } catch {
      return { ok: false, reason: "not-found" };
    }
    if (!dirStat.isDirectory()) {
      return { ok: false, reason: "not-found" };
    }
    const exePath = join(path, GTA5_EXE);
    let exeStat;
    try {
      exeStat = await stat(exePath);
    } catch {
      return { ok: false, reason: "no-executable" };
    }
    if (!exeStat.isFile()) {
      return { ok: false, reason: "no-executable" };
    }
    if (exeStat.size < MIN_GTA5_EXE_SIZE || exeStat.size > MAX_GTA5_EXE_SIZE) {
      return { ok: false, reason: "corrupted" };
    }
    if (await fileExists(join(path, GTA5_ENHANCED_EXE))) {
      return { ok: false, reason: "enhanced-version" };
    }
    if (!await fileExists(join(path, LEGACY_MARKER_RPF))) {
      return { ok: false, reason: "corrupted" };
    }
    return { ok: true };
  }
  /**
   * Персист выбранной установки. Перед сохранением путь ревалидируется,
   * чтобы злонамеренный или протухший рендерер не отравил `prefs` мусором.
   */
  async setPath(input) {
    const result = await this.validate(input.path);
    if (!result.ok) {
      this.deps.logger.warn("game install setPath rejected", {
        path: input.path,
        source: input.source,
        reason: result.reason
      });
      return result;
    }
    const next = { source: input.source, path: input.path };
    this.cached = next;
    this.cacheLoaded = true;
    this.deps.prefs.set(PREFS_KEY, next);
    this.deps.logger.info("game install persisted", { source: input.source, path: input.path });
    this.fanout(next);
    return result;
  }
  /**
   * Текущая записанная установка. После первого вызова читает из
   * in-memory кэша, чтобы не дёргать `electron-store` на каждом
   * прелайте запуска игры (эти обращения и так дёшевы — electron-store
   * после инита в памяти — но round-trip всё равно лишний).
   */
  get() {
    if (!this.cacheLoaded) {
      const raw = this.deps.prefs.get(PREFS_KEY, null);
      this.cached = isPersistedShape(raw) ? raw : null;
      this.cacheLoaded = true;
    }
    return this.cached;
  }
  /** Сбросить записанную установку. Используется, когда юзер хочет перевыбрать. */
  clear() {
    this.cached = null;
    this.cacheLoaded = true;
    this.deps.prefs.delete(PREFS_KEY);
    this.deps.logger.info("game install cleared");
    this.fanout(null);
  }
  onChange(cb) {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }
  fanout(install) {
    for (const listener of this.listeners) {
      try {
        listener(install);
      } catch (err) {
        this.deps.logger.error("game install change listener threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
}

function samePath(a, b) {
  const norm = (p) => p.replace(/[\\/]+$/, "").toLowerCase();
  return norm(a) === norm(b);
}

async function fileExists(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

function isPersistedShape(value) {
  if (typeof value !== "object" || value === null) return false;
  const v = value;
  if (typeof v["path"] !== "string" || v["path"].length === 0) return false;
  if (v["source"] !== "steam" && v["source"] !== "epic" && v["source"] !== "rockstar" && v["source"] !== "custom") {
    return false;
  }
  return true;
}
