import { causeMessage } from "../assets/assetCache";

const TTL_OK_MS = 2 * 60 * 1e3;

const TTL_FAIL_MS = 15 * 1e3;

const PROBE_TIMEOUT_MS = 4e3;

export class ApiBaseResolver {
  constructor(deps) {
    this.deps = deps;
    this.mainBase = trimTrailingSlash(deps.mainBase);
    this.mirrorBase = trimTrailingSlash(deps.mirrorBase);
    this.stagingBase = trimTrailingSlash(deps.stagingBase);
    this.probePath = trimLeadingSlash(deps.probePath);
    this.fetchImpl = deps.fetchImpl ?? globalThis.fetch.bind(globalThis);
  }
  deps;
  cachedBase = null;
  cachedBaseExpiresAt = 0;
  inflight = null;
  mainBase;
  mirrorBase;
  stagingBase;
  probePath;
  fetchImpl;
  /** Хосты в порядке, в котором их стоит пробовать для одного запроса. */
  fallbackOrder(currentBase) {
    if (currentBase === this.mainBase) return [this.mirrorBase];
    if (currentBase === this.mirrorBase) return [this.mainBase];
    return [];
  }
  isStagingMode() {
    return this.deps.isStaging();
  }
  /** Закрепить `newBase` как живой хост — зовётся из HttpClient после успешного фоллбека. */
  markFailover(newBase) {
    this.cachedBase = newBase;
    this.cachedBaseExpiresAt = Date.now() + TTL_OK_MS;
    this.deps.logger.info("api base failover committed", { base: newBase });
  }
  /** Инвалидировать кэш — следующий `getBase()` перепробит хосты. */
  invalidate() {
    this.cachedBase = null;
    this.cachedBaseExpiresAt = 0;
  }
  async getBase() {
    if (this.isStagingMode()) return this.stagingBase;
    const now = Date.now();
    if (this.cachedBase && now < this.cachedBaseExpiresAt) {
      return this.cachedBase;
    }
    if (this.inflight) return this.inflight;
    this.inflight = this.probeAndCache();
    try {
      return await this.inflight;
    } finally {
      this.inflight = null;
    }
  }
  async probeAndCache() {
    try {
      const resolved = await this.probe();
      this.cachedBase = resolved;
      this.cachedBaseExpiresAt = Date.now() + TTL_OK_MS;
      this.deps.logger.info("api base resolved", { base: resolved });
      return resolved;
    } catch (cause) {
      this.cachedBase = this.mainBase;
      this.cachedBaseExpiresAt = Date.now() + TTL_FAIL_MS;
      this.deps.logger.warn("api base probe failed, defaulting to main", {
        base: this.mainBase,
        cause: causeMessage(cause)
      });
      return this.mainBase;
    }
  }
  async probe() {
    const mainOk = await this.probeOne(this.mainBase);
    if (mainOk) return this.mainBase;
    const mirrorOk = await this.probeOne(this.mirrorBase);
    if (mirrorOk) return this.mirrorBase;
    throw new Error("Both API bases unreachable");
  }
  async probeOne(base) {
    const url = `${base}/${this.probePath}`;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      controller.abort();
    }, PROBE_TIMEOUT_MS);
    try {
      const response = await this.fetchImpl(url, {
        method: "HEAD",
        signal: controller.signal,
        // Редиректы не следуем — и 200, и 302 одинаково значат «хост жив».
        redirect: "manual"
      });
      return response.status < 500;
    } catch {
      return false;
    } finally {
      clearTimeout(timer);
    }
  }
}

function trimTrailingSlash(s) {
  return s.replace(/\/+$/, "");
}

function trimLeadingSlash(s) {
  return s.replace(/^\/+/, "");
}
