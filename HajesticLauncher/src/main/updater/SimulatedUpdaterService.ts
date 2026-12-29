export class SimulatedUpdaterService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  currentState = { kind: "idle" };
  listeners = /* @__PURE__ */ new Set();
  timers = /* @__PURE__ */ new Set();
  // 300 МБ фейкового веса — совпадает с Figma-моком ("X МБ из 300 МБ").
  static TOTAL_BYTES = 300 * 1024 * 1024;
  static FAKE_VERSION = "6.0.1";
  // Тик ~250мс (близко к продовому троттлингу 300мс, гладко едет с
  // transition ширины бара в 280мс), а скорость гуляет в этих границах —
  // чтобы на тесте был живой, плавно меняющийся МБ/с, а не константа.
  static TICK_MS = 250;
  static MIN_BPS = 100 * 1024 * 1024;
  static MAX_BPS = 200 * 1024 * 1024;
  getState() {
    return this.currentState;
  }
  onStateChange(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  checkForUpdates() {
    this.deps.logger.info("[updater] SIMULATED flow (dev) — no real download/install");
    this.emit({ kind: "checking" });
    this.after(1500, () => {
      this.emit({ kind: "available", version: SimulatedUpdaterService.FAKE_VERSION });
      this.runFakeDownload();
    });
    return Promise.resolve();
  }
  // No-op: в dev никогда не ставим. AppKernel зовёт это на `downloaded`;
  // просто держим экран 100%, чтобы UI загрузки можно было разглядывать.
  startInstall() {
    this.deps.logger.info("[updater] SIMULATED startInstall ignored (dev)");
  }
  runFakeDownload() {
    const { TOTAL_BYTES: total, TICK_MS: stepMs, MIN_BPS, MAX_BPS } = SimulatedUpdaterService;
    const dt = stepMs / 1e3;
    let transferred = 0;
    let bytesPerSecond = (MIN_BPS + MAX_BPS) / 2;
    const tick = () => {
      const delta = (Math.random() - 0.5) * (MAX_BPS - MIN_BPS) * 0.3;
      bytesPerSecond = Math.min(MAX_BPS, Math.max(MIN_BPS, bytesPerSecond + delta));
      transferred = Math.min(total, transferred + bytesPerSecond * dt);
      const percent = transferred / total * 100;
      this.emit({ kind: "downloading", percent, bytesPerSecond, transferred, total });
      if (transferred >= total) {
        this.after(400, () => {
          this.emit({ kind: "downloaded", version: SimulatedUpdaterService.FAKE_VERSION });
        });
        return;
      }
      this.after(stepMs, tick);
    };
    this.after(stepMs, tick);
  }
  after(ms, fn) {
    const t = setTimeout(() => {
      this.timers.delete(t);
      fn();
    }, ms);
    this.timers.add(t);
  }
  emit(state) {
    this.currentState = state;
    for (const listener of this.listeners) {
      try {
        listener(state);
      } catch (err) {
        this.deps.logger.error("updater listener threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
}
