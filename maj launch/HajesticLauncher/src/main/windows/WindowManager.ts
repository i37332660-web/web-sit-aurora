import { BrowserWindow } from "electron";
import { crossFade } from "./crossFade";
import { resolveRendererTarget } from "./paths";
import { applySecurityHardening } from "./security";
import { authWindowSpec, mainWindowSpec, updaterWindowSpec } from "./specs";

export class WindowManager {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  windows = /* @__PURE__ */ new Map();
  /**
   * Очередь сериализации переходов: crossFade'ы НЕ должны накладываться.
   * Гонка на старте (апдейтер `not-available`, пока restore ещё 'restoring'
   * → updater→auth; затем restore доезжает signed-in → auth→main) запускала
   * два crossFade'а одновременно на одних окнах — оставался zero-window миг →
   * `window-all-closed` → выход (main мелькал и закрывался). Очередь гонит
   * переходы строго по одному; crossFade показывает новое окно ДО закрытия
   * старого, так что при последовательном исполнении ≥1 окно есть всегда.
   */
  transitionChain = Promise.resolve();
  /**
   * Ставит переход в хвост очереди. `then(fn, fn)` — следующий стартует, даже
   * если предыдущий упал; цепочку глушим от reject'а (сбой одного перехода её
   * не отравляет), а сам результат пробрасываем вызывающему.
   */
  enqueueTransition(fn) {
    const run = this.transitionChain.then(fn, fn);
    this.transitionChain = run.then(
      () => void 0,
      () => void 0
    );
    return run;
  }
  openUpdater(opts = {}) {
    return this.openWindow("updater", updaterWindowSpec(this.deps.env), opts);
  }
  openAuth(opts = {}) {
    return this.openWindow("auth", authWindowSpec(this.deps.env), opts);
  }
  openMain(opts = {}) {
    return this.openWindow("main", mainWindowSpec(this.deps.env), opts);
  }
  transitionUpdaterToAuth() {
    return this.enqueueTransition(async () => {
      if (this.getByRole("auth")) {
        this.deps.logger.warn("transitionUpdaterToAuth: auth window already open; no-op");
        return;
      }
      const updater = this.getByRole("updater");
      const auth = await this.openAuth({ hiddenUntilReady: true });
      this.deps.logger.info("transition: updater → auth");
      await crossFade({ oldWindow: updater, newWindow: auth });
    });
  }
  transitionAuthToMain() {
    return this.enqueueTransition(async () => {
      if (this.getByRole("main")) {
        this.deps.logger.warn("transitionAuthToMain: main window already open; no-op");
        return;
      }
      const auth = this.getByRole("auth");
      const main = await this.openMain({ hiddenUntilReady: true });
      this.deps.logger.info("transition: auth → main");
      await crossFade({ oldWindow: auth, newWindow: main });
    });
  }
  /**
   * Зеркало `transitionAuthToMain` — для флоу Аккаунт → «Выйти». Открывает
   * auth скрытым, кроссфейдит, потом закрывает main — процесс рендерера
   * умирает и освобождает всю занятую память.
   */
  transitionMainToAuth() {
    return this.enqueueTransition(async () => {
      if (this.getByRole("auth")) {
        this.deps.logger.warn("transitionMainToAuth: auth window already open; no-op");
        return;
      }
      const main = this.getByRole("main");
      const auth = await this.openAuth({ hiddenUntilReady: true });
      this.deps.logger.info("transition: main → auth");
      await crossFade({ oldWindow: main, newWindow: auth });
    });
  }
  getByRole(role) {
    const win = this.windows.get(role);
    if (!win) return null;
    if (win.isDestroyed()) {
      this.windows.delete(role);
      return null;
    }
    return win;
  }
  hasAnyOpen() {
    for (const win of this.windows.values()) {
      if (!win.isDestroyed()) return true;
    }
    return false;
  }
  /**
   * Сфокусировать самое релевантное открытое окно по приоритету:
   * main > auth > updater. Свёрнутые разворачивает. No-op, если окон
   * нет. Используется second-instance хендлером.
   */
  focusActive() {
    const priority = ["main", "auth", "updater"];
    for (const role of priority) {
      const win = this.getByRole(role);
      if (!win) continue;
      if (win.isMinimized()) win.restore();
      win.focus();
      return;
    }
  }
  /**
   * Свернуть main. Зовёт GameService, пока крутится patcher-пайплайн —
   * юзеру на экране нужно окно игры, не лаунчер. No-op, если main закрыт.
   */
  minimizeActive() {
    const win = this.getByRole("main");
    if (win && !win.isMinimized()) win.minimize();
  }
  /**
   * Развернуть + сфокусировать main после завершения попытки запуска
   * (успех, ошибка или выход из игры). Симметрично `minimizeActive`.
   */
  restoreActive() {
    const win = this.getByRole("main");
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  }
  destroyAll() {
    for (const [role, win] of this.windows) {
      if (!win.isDestroyed()) {
        win.destroy();
      }
      this.windows.delete(role);
    }
  }
  async openWindow(role, spec, opts) {
    const existing = this.getByRole(role);
    if (existing) {
      this.deps.logger.debug("openWindow: returning existing instance", { role });
      existing.focus();
      return existing;
    }
    const restored = this.deps.windowState?.applyTo(role, spec) ?? { spec, maximize: false };
    const win = new BrowserWindow(restored.spec);
    if (restored.maximize) win.maximize();
    this.windows.set(role, win);
    applySecurityHardening(win, this.deps.env, this.deps.localOrigin?.() ?? null);
    this.deps.windowState?.track(role, win);
    let markReady;
    const ready = new Promise((resolve) => {
      markReady = resolve;
    });
    win.once("ready-to-show", () => {
      if (!opts.hiddenUntilReady) {
        win.show();
      }
      markReady?.();
    });
    win.on("closed", () => {
      this.windows.delete(role);
    });
    let closedDuringLoad = false;
    win.once("close", () => {
      closedDuringLoad = true;
    });
    if (this.deps.env.isDevelopment) {
      win.webContents.on("before-input-event", (event, input) => {
        if (input.type !== "keyDown") return;
        const key = input.key.toLowerCase();
        const isToggle = key === "f12" || input.control && input.shift && key === "i";
        if (!isToggle) return;
        event.preventDefault();
        if (win.webContents.isDevToolsOpened()) {
          win.webContents.closeDevTools();
        } else {
          win.webContents.openDevTools({ mode: "detach" });
        }
      });
    }
    win.webContents.on("console-message", (event) => {
      this.deps.logger.debug("renderer console", {
        role,
        level: event.level,
        message: event.message,
        line: event.lineNumber,
        source: event.sourceId
      });
    });
    win.webContents.on("did-fail-load", (_e, errorCode, errorDesc, validatedUrl) => {
      const level = closedDuringLoad ? "debug" : "error";
      this.deps.logger[level]("renderer load failed", {
        role,
        errorCode,
        errorDesc,
        url: validatedUrl
      });
    });
    win.webContents.on("render-process-gone", (_e, details) => {
      this.deps.logger.error("renderer crashed", { role, reason: details.reason });
      markReady?.();
    });
    const target = resolveRendererTarget(this.deps.env, role, this.deps.localOrigin?.() ?? null);
    this.deps.logger.debug("opening window", { role, target: target.kind });
    try {
      if (target.kind === "url") {
        await win.loadURL(target.url);
      } else {
        await win.loadFile(target.path);
      }
    } catch (err) {
      if (closedDuringLoad || win.isDestroyed()) {
        this.windows.delete(role);
        return win;
      }
      win.destroy();
      this.windows.delete(role);
      throw err;
    }
    if (opts.hiddenUntilReady) {
      await ready;
    }
    return win;
  }
}
