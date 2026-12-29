import { session } from "electron";
import { NsisUpdater } from "electron-updater";
import { pickReachableUrl, UPDATE_ENDPOINTS } from "./endpoints";

export class AutoUpdaterService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  updater = null;
  currentState = { kind: "idle" };
  listeners = /* @__PURE__ */ new Set();
  prepared = null;
  getState() {
    return this.currentState;
  }
  onStateChange(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  async checkForUpdates() {
    try {
      const updater = await this.prepare();
      this.emit({ kind: "checking" });
      await updater.checkForUpdates();
      if (this.currentState.kind === "available") {
        await session.defaultSession.clearCache();
        await updater.downloadUpdate();
      }
    } catch (err) {
      this.deps.logger.warn("updater check failed", { error: serializeError(err) });
      this.emit({
        kind: "error",
        message: err instanceof Error ? err.message : "check failed",
        code: "CHECK_FAILED"
      });
    }
  }
  startInstall() {
    if (this.currentState.kind !== "downloaded") {
      this.deps.logger.warn("startInstall ignored — no update downloaded", {
        state: this.currentState.kind
      });
      return;
    }
    this.updater?.quitAndInstall(true, true);
  }
  prepare() {
    this.prepared ??= this.buildUpdater();
    return this.prepared;
  }
  async buildUpdater() {
    const endpoint = UPDATE_ENDPOINTS[this.deps.channel];
    const url = await pickReachableUrl([endpoint.primary, ...endpoint.fallbacks], {
      probePath: `${this.deps.channel}.yml`
    });
    this.deps.logger.info("updater initialised", { channel: this.deps.channel, url });
    const updater = new NsisUpdater({
      provider: "generic",
      url,
      channel: this.deps.channel,
      useMultipleRangeRequest: false
    });
    updater.autoDownload = false;
    updater.autoInstallOnAppQuit = false;
    this.wireEvents(updater);
    this.updater = updater;
    return updater;
  }
  wireEvents(updater) {
    updater.on("checking-for-update", () => {
      this.emit({ kind: "checking" });
    });
    updater.on("update-available", (info) => {
      this.emit({ kind: "available", version: info.version });
    });
    updater.on("update-not-available", () => {
      this.emit({ kind: "not-available" });
    });
    updater.on("error", (err) => {
      this.emit({ kind: "error", message: err.message, code: "UPDATER_ERROR" });
    });
    updater.on("download-progress", (p) => {
      this.emit({
        kind: "downloading",
        percent: p.percent,
        bytesPerSecond: p.bytesPerSecond,
        transferred: p.transferred,
        total: p.total
      });
    });
    updater.on("update-downloaded", (info) => {
      this.emit({ kind: "downloaded", version: info.version });
    });
  }
  emit(state) {
    this.currentState = state;
    this.deps.logger.debug("updater state", { state });
    for (const listener of this.listeners) {
      try {
        listener(state);
      } catch (err) {
        this.deps.logger.error("updater listener threw", { error: serializeError(err) });
      }
    }
  }
}

function serializeError(err) {
  if (err instanceof Error) return { name: err.name, message: err.message };
  return { message: String(err) };
}
