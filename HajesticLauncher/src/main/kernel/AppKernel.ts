import { app, Menu, session } from "electron";
import { CDN_HOSTS } from "../../shared/env/cdn";
import { REGION_VALUES } from "../../shared/env/region";
import { OLD_LAUNCHER_REG_LAST_SERVER, OLD_LAUNCHER_REG_PATH, OLD_LAUNCHER_REG_SELECTED_REGION } from "../../shared/game/gameFolder.constants";
import { assetCacheDir, installAssetCache } from "../assets/assetCache";
import { criticalAssetUrls } from "../assets/criticalAssets";
import { consolidateDataFolder } from "../bootstrap/consolidateDataFolder";
import { argvHasCrashFlag } from "../bootstrap/crashFlag";
import { registerAllHandlers } from "../ipc/index";
import { readRegSz } from "../platform/winRegistry";
import { installAssetProtocol } from "../protocols/assetProtocol";
import { installMediaProxy } from "../protocols/mediaProxy";
import { installPermissions, installResponseHeaders } from "../session/headers";
import { rendererRootDir } from "../windows/paths";
import { AppPhase } from "./phase";

const APP_USER_MODEL_ID = "com.majestic-rp.launcher";

const PREFS_KEY_LAST_VISITED_SERVER = "settings.lastVisitedServerId";

const PREFS_KEY_REGION = "region";

export class AppKernel {
  constructor(container) {
    this.container = container;
    this.logger = container.resolve("loggerFactory").createLogger("kernel");
  }
  container;
  phase = AppPhase.Idle;
  logger;
  async start() {
    this.assertPhase(AppPhase.Idle);
    await this.bootstrap();
    await this.preFlight();
    this.subscribeAppEvents();
    await this.windowsUp();
    this.transition(AppPhase.Running);
  }
  /** Фоллбек для падений, случившихся до завершения `start()`. */
  crashStart(err) {
    try {
      const crash = this.container.resolve("crashReporter");
      crash.capture(err, { tags: { source: "kernel:crashStart" } });
      void crash.flush(2e3).then(
        () => {
          app.exit(1);
        },
        () => {
          app.exit(1);
        }
      );
    } catch {
      console.error("[AppKernel] fatal during start():", err);
      app.exit(1);
    }
  }
  /**
   * Зовётся из index.ts при старте второго инстанса: вытаскиваем deep-link'и
   * из нового argv и фокусируем активное окно.
   */
  handleSecondInstance(argv, workingDir) {
    const protocolHandler = this.container.resolve("protocolHandler");
    const wm = this.container.resolve("windowManager");
    this.logger.debug("second instance launched", { cwd: workingDir });
    if (argvHasCrashFlag(argv)) {
      this.logger.info("second instance: -crash relaunch, scanning crashdumps");
      const crashService = this.container.resolve("crashService");
      void crashService.scanAndUpload({ fresh: true }).catch((err) => {
        this.logger.warn("second instance: crash scan failed", {
          error: err instanceof Error ? err.message : String(err)
        });
      });
    }
    protocolHandler.handleArgv(argv);
    wm.focusActive();
  }
  async bootstrap() {
    this.transition(AppPhase.Bootstrap);
    if (process.platform === "win32") {
      app.setAppUserModelId(APP_USER_MODEL_ID);
    }
    Menu.setApplicationMenu(null);
    await consolidateDataFolder(this.logger);
    await this.seedRegion();
    const crash = this.container.resolve("crashReporter");
    const shutdown = this.container.resolve("shutdown");
    const protocolHandler = this.container.resolve("protocolHandler");
    const env = this.container.resolve("env");
    process.on("uncaughtException", (err) => {
      crash.capture(err, { tags: { source: "main:uncaughtException" } });
    });
    process.on("unhandledRejection", (reason) => {
      crash.capture(reason, { tags: { source: "main:unhandledRejection" } });
    });
    app.on("child-process-gone", (_event, details) => {
      if (details.reason === "clean-exit") return;
      crash.capture(new Error(`child process ${details.type} gone: ${details.reason}`), {
        tags: {
          source: "app:child-process-gone",
          "process.type": details.type,
          "process.reason": details.reason
        },
        extra: {
          exitCode: details.exitCode,
          serviceName: details.serviceName,
          name: details.name
        }
      });
    });
    app.on("render-process-gone", (_event, _webContents, details) => {
      if (details.reason === "clean-exit") return;
      crash.capture(new Error(`renderer gone: ${details.reason}`), {
        tags: {
          source: "app:render-process-gone",
          "process.reason": details.reason
        },
        extra: {
          exitCode: details.exitCode
        }
      });
    });
    protocolHandler.register();
    protocolHandler.handleArgv(process.argv);
    shutdown.install();
    shutdown.register(async () => {
      await crash.flush(2e3);
    });
    const crashService = this.container.resolve("crashService");
    void crashService.scanAndUpload({ fresh: argvHasCrashFlag(process.argv) }).catch((err) => {
      this.logger.warn("bootstrap: crash backlog scan failed", {
        error: err instanceof Error ? err.message : String(err)
      });
    });
    const gameFolder = this.container.resolve("gameFolderService");
    const hashCache = this.container.resolve("hashCacheService");
    const developerService = this.container.resolve("developerService");
    const modsService = this.container.resolve("modsService");
    await Promise.all([
      gameFolder.init(),
      hashCache.init(),
      developerService.init(),
      modsService.init(),
      this.seedLastVisitedServer()
    ]);
    void modsService.reconcile().catch((err) => {
      this.logger.warn("mods reconcile failed", {
        error: err instanceof Error ? err.message : String(err)
      });
    });
    const auth = this.container.resolve("authService");
    void auth.restoreSession().catch((err) => {
      this.logger.warn("restore session failed", {
        error: err instanceof Error ? err.message : String(err)
      });
    });
    this.logger.info("bootstrap complete", {
      channel: env.releaseChannel,
      development: env.isDevelopment,
      showUpdater: env.showUpdater,
      logsDir: app.getPath("logs"),
      userData: app.getPath("userData"),
      pendingDeepLinks: protocolHandler.pendingCount()
    });
  }
  /**
   * Сид «последнего сервера» из реестра старого лаунчера в наш pref — один
   * раз, только если у нас ещё пусто. Цель: карточка «Заходили в последний
   * раз» на главной не пустует сразу после апдейта поверх прода (ориг хранит
   * id в `lastVisitedServerID`, мы — в pref `settings.lastVisitedServerId`).
   * Best-effort: нет орига / нечитаемый реестр → `readRegSz` вернёт null,
   * молча пропускаем — pref заполнит первый же запуск игры.
   */
  async seedRegion() {
    const prefs = this.container.resolve("prefsStorage");
    if (prefs.has(PREFS_KEY_REGION)) return;
    const value = await readRegSz(
      OLD_LAUNCHER_REG_PATH,
      OLD_LAUNCHER_REG_SELECTED_REGION,
      this.logger
    );
    if (value === null || !REGION_VALUES.includes(value)) return;
    prefs.set(PREFS_KEY_REGION, value);
    this.logger.info("bootstrap: seeded region from old launcher", { region: value });
  }
  async seedLastVisitedServer() {
    const prefs = this.container.resolve("prefsStorage");
    if (prefs.get(PREFS_KEY_LAST_VISITED_SERVER, null) !== null) return;
    const id = await readRegSz(OLD_LAUNCHER_REG_PATH, OLD_LAUNCHER_REG_LAST_SERVER, this.logger);
    if (id === null) return;
    prefs.set(PREFS_KEY_LAST_VISITED_SERVER, id);
    this.logger.info("bootstrap: seeded lastVisitedServer from old launcher", { serverId: id });
  }
  async preFlight() {
    this.transition(AppPhase.PreFlight);
    const env = this.container.resolve("env");
    if (!env.rendererDevServerUrl) {
      const localServer = this.container.resolve("localServer");
      await localServer.start(rendererRootDir());
    }
    installResponseHeaders(session.defaultSession, env);
    installPermissions(session.defaultSession);
    installAssetProtocol();
    installMediaProxy({
      logger: this.container.resolve("loggerFactory").createLogger("media-proxy")
    });
    const assetCache = installAssetCache({
      logger: this.container.resolve("loggerFactory").createLogger("asset-cache"),
      cacheDir: assetCacheDir()
    });
    const cdnBase = "https://cdn.majestic-files.net/public/master/static";
    if (CDN_HOSTS.some((host) => cdnBase.startsWith(host))) {
      const projectSelected = this.container.resolve("projectService").get() !== null;
      void assetCache.warmMany(criticalAssetUrls({ cdnBase, projectSelected })).catch((err) => {
        this.logger.warn("critical assets prewarm failed", {
          error: err instanceof Error ? err.message : String(err)
        });
      });
    }
    registerAllHandlers(this.container);
  }
  async windowsUp() {
    this.transition(AppPhase.WindowsUp);
    const wm = this.container.resolve("windowManager");
    const shutdown = this.container.resolve("shutdown");
    const env = this.container.resolve("env");
    shutdown.register(() => {
      wm.destroyAll();
    });
    if (env.showUpdater) {
      await this.runUpdaterFlow();
      return;
    }
    this.logger.info("skipping updater (dev); auth state", {
      state: this.container.resolve("authService").getSnapshot().state
    });
    await wm.openAuth();
    if (this.container.resolve("authService").getSnapshot().state === "signed-in") {
      await wm.transitionAuthToMain();
    }
  }
  async runUpdaterFlow() {
    const wm = this.container.resolve("windowManager");
    const updater = this.container.resolve("autoUpdaterService");
    await wm.openUpdater();
    let settled = false;
    const unsubscribe = updater.onStateChange((state) => {
      if (settled) return;
      if (state.kind === "downloaded") {
        settled = true;
        unsubscribe();
        updater.startInstall();
      } else if (state.kind === "not-available" || state.kind === "error") {
        settled = true;
        unsubscribe();
        void wm.transitionUpdaterToAuth().then(() => {
          if (this.container.resolve("authService").getSnapshot().state === "signed-in") {
            return wm.transitionAuthToMain();
          }
          return void 0;
        }).catch((err) => {
          this.logger.error("updater → auth/main transition failed", {
            error: err instanceof Error ? err.message : String(err)
          });
        });
      }
    });
    await updater.checkForUpdates();
  }
  /**
   * App-подписки уровня всего приложения. Зовётся ДО windowsUp — подписки
   * должны встать раньше, чем откроется (и потенциально закроется) первое окно.
   */
  subscribeAppEvents() {
    const wm = this.container.resolve("windowManager");
    const shutdown = this.container.resolve("shutdown");
    const auth = this.container.resolve("authService");
    app.on("activate", () => {
      if (wm.hasAnyOpen()) return;
      if (auth.getSnapshot().state === "signed-in") {
        void wm.openMain();
      } else {
        void wm.openAuth();
      }
    });
    app.on("window-all-closed", () => {
      if (process.platform !== "darwin") {
        void shutdown.requestShutdown();
      }
    });
  }
  assertPhase(expected) {
    if (this.phase !== expected) {
      throw new Error(`AppKernel: expected phase "${expected}", got "${this.phase}"`);
    }
  }
  transition(next) {
    this.phase = next;
  }
}

export function acquireSingleInstanceLock(opts) {
  const acquired = app.requestSingleInstanceLock();
  if (!acquired) {
    opts.logger.info("single-instance lock not acquired — another instance is running");
    return false;
  }
  app.on("second-instance", (_event, argv, workingDirectory) => {
    opts.logger.debug("second-instance triggered", {
      argv,
      cwd: workingDirectory
    });
    opts.onSecondInstance(argv, workingDirectory);
  });
  return true;
}
