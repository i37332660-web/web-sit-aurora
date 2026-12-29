import { allowedRegions, allowedRegionsByProject, defaultRegion } from "../../shared/env/region";
import { isProductionChannel } from "../../shared/env/releaseChannel";
import { causeMessage } from "../assets/assetCache";

const REGIONS = ["ru", "eu", "test"];

const STORAGE_KEY = "region";

const FALLBACK_REGION = "ru";

export class RegionService {
  constructor(deps) {
    this.deps = deps;
    const stored = deps.prefs.get(STORAGE_KEY, defaultRegion(deps.releaseChannel));
    this.intended = this.channelClamp(stored);
    if (this.intended !== stored) {
      deps.prefs.set(STORAGE_KEY, this.intended);
      deps.logger.warn("region clamped to channel default", {
        was: stored,
        now: this.intended,
        channel: deps.releaseChannel
      });
    }
    this.current = this.clamp(this.intended);
  }
  deps;
  // `intended` — выбор юзера, заклампленный ТОЛЬКО по каналу (под этим ключом и
  // персистится). `current` — производный эффективный регион: то же намерение,
  // доп-заклампленное под текущий проект (RO без Global). Держим намерение
  // отдельно, чтобы кламп на RO не «съел» eu-выбор: вернулись на Majestic →
  // reclamp восстановит Global из намерения, а не залипнет на СНГ.
  intended;
  current;
  listeners = /* @__PURE__ */ new Set();
  get() {
    return this.current;
  }
  set(region) {
    if (!REGIONS.includes(region)) {
      this.deps.logger.warn("region set with unknown value, ignoring", { value: region });
      return this.current;
    }
    this.intended = this.channelClamp(region);
    this.deps.prefs.set(STORAGE_KEY, this.intended);
    return this.commit(this.clamp(this.intended));
  }
  /**
   * Пере-клампит текущий регион под АКТУАЛЬНЫЙ проект — зовётся при смене
   * проекта (project.onChange). Напр. был Global на Majestic, переключились на
   * RO → Global недопустим → клампится в СНГ, broadcast'ит смену в Настройки.
   */
  reclamp() {
    return this.commit(this.clamp(this.intended));
  }
  /**
   * Применяет эффективный регион: broadcast'ит слушателям, если реально
   * сменился. Персист тут НЕ делаем — он привязан к смене намерения (set /
   * конструктор); `current` всегда производное от намерения + проекта.
   */
  commit(next) {
    if (next === this.current) return this.current;
    this.current = next;
    this.deps.logger.info("region changed", { region: this.current });
    for (const listener of this.listeners) {
      try {
        listener(this.current);
      } catch (cause) {
        this.deps.logger.error("region listener threw", { cause: causeMessage(cause) });
      }
    }
    return this.current;
  }
  onChange(cb) {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }
  /**
   * true, когда текущий регион выбирает staging-API. Используется в
   * `ApiBaseResolver.isStaging()` и при выборе слота `TokenStore`.
   */
  isStagingBackend() {
    if (isProductionChannel(this.deps.releaseChannel)) return false;
    return this.current === "test";
  }
  channelClamp(region) {
    return allowedRegions(this.deps.releaseChannel).includes(region) ? region : defaultRegion(this.deps.releaseChannel);
  }
  /** Кламп эффективного региона по каналу И проекту (RO без Global). */
  clamp(region) {
    const allowed = allowedRegionsByProject(this.deps.releaseChannel, this.deps.getCurrentProject());
    return allowed.includes(region) ? region : FALLBACK_REGION;
  }
}
