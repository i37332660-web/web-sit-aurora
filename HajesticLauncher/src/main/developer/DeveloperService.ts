import { isProductionChannel } from "../../shared/env/releaseChannel";

const DEFAULT_FLAGS = {
  branch: "release",
  cdnToken: "",
  debug: false,
  skipBranchCheck: false,
  skipServerResourcesCheck: false,
  modalsPanel: true
};

function isPlainRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export class DeveloperService {
  constructor(deps) {
    this.deps = deps;
    this.active = !isProductionChannel(deps.releaseChannel);
  }
  deps;
  /** Флаги в памяти, смерженные из реестра на init. */
  flags = { ...DEFAULT_FLAGS };
  /** Неизвестные ключи реестра (ориговые connectIP/connectPWD…) — сохраняем при записи. */
  extraKeys = {};
  /** Dev-настройки применяются только на alpha/beta. */
  active;
  /**
   * Хвост очереди записей в реестр. `reg.exe` — отдельный процесс без
   * какой-либо синхронизации: два конкурентных `setFlag` могли финишировать
   * в обратном порядке, и в реестре оставался устаревший blob без второго
   * флага (а после рестарта init() молча откатывал его и в памяти).
   */
  persistQueue = Promise.resolve();
  /** Доступны ли dev-настройки на этом канале (alpha/beta). */
  isActive() {
    return this.active;
  }
  /** Загрузить флаги из реестра (best-effort; отсутствие = дефолты). */
  async init() {
    const raw = await this.deps.registry.read();
    if (raw === null) return;
    try {
      const parsed = JSON.parse(raw);
      if (!isPlainRecord(parsed)) return;
      const {
        branch,
        cdnToken,
        debug,
        skipBranchCheck,
        skipServerResourcesCheck,
        modalsPanel,
        ...rest
      } = parsed;
      this.extraKeys = rest;
      this.flags = {
        branch: typeof branch === "string" && branch.length > 0 ? branch : DEFAULT_FLAGS.branch,
        cdnToken: typeof cdnToken === "string" ? cdnToken : DEFAULT_FLAGS.cdnToken,
        debug: typeof debug === "boolean" ? debug : DEFAULT_FLAGS.debug,
        skipBranchCheck: typeof skipBranchCheck === "boolean" ? skipBranchCheck : false,
        skipServerResourcesCheck: typeof skipServerResourcesCheck === "boolean" ? skipServerResourcesCheck : false,
        modalsPanel: typeof modalsPanel === "boolean" ? modalsPanel : false
      };
    } catch (err) {
      this.deps.logger.warn("developer: failed to parse registry blob", {
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }
  /**
   * Флаги КАК ПРИМЕНЯЮТСЯ. На продовых каналах каждый флаг — дефолт
   * (ветка `release`, тумблеры выключены) независимо от того, что лежит в
   * реестре — единая точка нейтрализации, которую читает GameService.
   */
  getAll() {
    return this.active ? { ...this.flags } : { ...DEFAULT_FLAGS };
  }
  /** Сохранить один флаг (на проде no-op). Возвращает обновлённый применяемый набор. */
  async setFlag(key, value) {
    if (!this.active) {
      this.deps.logger.warn("developer.setFlag ignored on production channel", { key });
      return this.getAll();
    }
    const next = applyFlag(this.flags, key, value);
    if (next === this.flags) return this.getAll();
    this.flags = next;
    await this.persist();
    return this.getAll();
  }
  persist() {
    const task = this.persistQueue.then(async () => {
      const blob = { ...this.extraKeys, ...this.flags };
      const ok = await this.deps.registry.write(JSON.stringify(blob));
      if (!ok) this.deps.logger.warn("developer: registry write failed");
    });
    this.persistQueue = task.catch(() => void 0);
    return task;
  }
}

function applyFlag(flags, key, value) {
  switch (key) {
    case "branch":
      return typeof value === "string" ? { ...flags, branch: value } : flags;
    case "cdnToken":
      return typeof value === "string" ? { ...flags, cdnToken: value } : flags;
    case "debug":
      return typeof value === "boolean" ? { ...flags, debug: value } : flags;
    case "skipBranchCheck":
      return typeof value === "boolean" ? { ...flags, skipBranchCheck: value } : flags;
    case "skipServerResourcesCheck":
      return typeof value === "boolean" ? { ...flags, skipServerResourcesCheck: value } : flags;
    case "modalsPanel":
      return typeof value === "boolean" ? { ...flags, modalsPanel: value } : flags;
    default:
      return flags;
  }
}
