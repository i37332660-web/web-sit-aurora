import { join } from "node:path";
import sudoPrompt from "@vscode/sudo-prompt";
import { API_BASES } from "../../shared/env/backends";
import { app } from "electron";
import { assetCacheDir } from "../assets/assetCache";
import { makeLauncherIconLoader } from "../assets/launcherIcon";
import { AuthService } from "../auth/AuthService";
import { AuroraAuthClient } from "../auth/AuroraAuthClient";
import { TokenStore } from "../auth/TokenStore";
import { BackupService } from "../backup/BackupService";
import { CrashService } from "../crash/CrashService";
import { NoopCrashReporter } from "../crash/NoopCrashReporter";
import { SentryCrashReporter } from "../crash/SentryCrashReporter";
import { DeveloperService } from "../developer/DeveloperService";
import { createRegistryDeveloperStore } from "../developer/registryStore";
import { DownloadService } from "../downloads/DownloadService";
import { parseEnv } from "../env/parseEnv";
import { resolveGtaPlatformFromFolder } from "../game/drm";
import { GameService } from "../game/GameService";
import { FiveMService } from "../fivem/FiveMService";
import { GtaPathSanitizer } from "../game/GtaPathSanitizer";
import { toPatcherPlatform } from "../game/launchConfig";
import { isGameProcessAlive } from "../game/processes";
import { BranchAccessClient, GameFilesService } from "../gameFiles/GameFilesService";
import { GameInstallService } from "../gameInstall/GameInstallService";
import { HashCacheService } from "../hash/HashCacheService";
import { ApiBaseResolver } from "../http/ApiBaseResolver";
import { HttpClient } from "../http/HttpClient";
import { Shutdown } from "../kernel/Shutdown";
import { ElectronLogFactory } from "../logging/ElectronLogFactory";
import { MasterlistService } from "../masterlist/MasterlistService";
import { ModsApiClient, USE_LEGACY_MODS_CDN } from "../mods/ModsApiClient";
import { ModsService } from "../mods/ModsService";
import { createRegistryModStore } from "../mods/registryModStore";
import { HttpNewsSource } from "../news/HttpNewsSource";
import { PatcherService } from "../patcher/PatcherService";
import { writeRegSz } from "../platform/winRegistry";
import { ProtocolHandler } from "../protocol/ProtocolHandler";
import { LocalServer } from "../server/LocalServer";
import { ServerConnectService } from "../serverConnect/ServerConnectService";
import { GameFolderService } from "../services/gameFolder/GameFolderService";
import { GameMigrationService } from "../services/gameFolder/GameMigrationService";
import { MaintenanceService } from "../services/MaintenanceService";
import { PermissionsRepairService } from "../services/PermissionsRepairService";
import { ProjectService } from "../services/ProjectService";
import { RegionService } from "../services/RegionService";
import { ElectronStoreAdapter } from "../storage/ElectronStoreAdapter";
import { SafeStorageAdapter } from "../storage/SafeStorageAdapter";
import { AutoUpdaterService } from "../updater/AutoUpdaterService";
import { SimulatedUpdaterService } from "../updater/SimulatedUpdaterService";
import { WindowManager } from "../windows/WindowManager";
import { WindowStateService } from "../windows/WindowStateService";
import { Container } from "./Container";

export const PROTOCOL_SCHEME = "majesticrp";

export function buildContainer() {
  const container = new Container();
  const env = parseEnv();
  container.bind("env", env);
  const loggerFactory = new ElectronLogFactory({ isDevelopment: env.isDevelopment });
  container.bind("loggerFactory", loggerFactory);
  const prefsStorage = new ElectronStoreAdapter({
    name: `prefs.${env.releaseChannel}`,
    logger: loggerFactory.createLogger("prefs")
  });
  container.bind("prefsStorage", prefsStorage);
  const secureStorage = new SafeStorageAdapter({
    storageDir: join(app.getPath("userData"), "secure"),
    logger: loggerFactory.createLogger("secure-storage")
  });
  container.bind("secureStorage", secureStorage);
  const crashReporter = env.sentryDsn !== void 0 ? new SentryCrashReporter({
    dsn: env.sentryDsn,
    channel: env.releaseChannel,
    release: `majestic-launcher@${app.getVersion()}-${env.releaseChannel}`,
    logger: loggerFactory.createLogger("crash-reporter")
  }) : new NoopCrashReporter(loggerFactory.createLogger("crash-reporter"));
  container.bind("crashReporter", crashReporter);
  const shutdown = new Shutdown(loggerFactory.createLogger("shutdown"));
  container.bind("shutdown", shutdown);
  const autoUpdaterService = env.isPackaged || !env.showUpdater ? new AutoUpdaterService({
    channel: env.releaseChannel,
    logger: loggerFactory.createLogger("updater")
  }) : new SimulatedUpdaterService({ logger: loggerFactory.createLogger("updater") });
  container.bind("autoUpdaterService", autoUpdaterService);
  const protocolHandler = new ProtocolHandler({
    scheme: PROTOCOL_SCHEME,
    logger: loggerFactory.createLogger("protocol")
  });
  container.bind("protocolHandler", protocolHandler);
  const windowStateService = new WindowStateService({
    prefs: prefsStorage,
    logger: loggerFactory.createLogger("window-state")
  });
  container.bind("windowStateService", windowStateService);
  const localServer = new LocalServer({ logger: loggerFactory.createLogger("local-server") });
  container.bind("localServer", localServer);
  shutdown.register(async () => {
    await localServer.stop();
  });
  const windowManager = new WindowManager({
    env,
    logger: loggerFactory.createLogger("window-manager"),
    windowState: windowStateService,
    localOrigin: () => localServer.origin
  });
  container.bind("windowManager", windowManager);
  const projectService = new ProjectService({
    prefs: prefsStorage,
    logger: loggerFactory.createLogger("project"),
    releaseChannel: env.releaseChannel
  });
  container.bind("projectService", projectService);
  const regionService = new RegionService({
    prefs: prefsStorage,
    logger: loggerFactory.createLogger("region"),
    releaseChannel: env.releaseChannel,
    getCurrentProject: () => projectService.get()
  });
  container.bind("regionService", regionService);
  const apiBaseResolver = new ApiBaseResolver({
    mainBase: API_BASES.main,
    mirrorBase: API_BASES.mirror,
    stagingBase: API_BASES.staging,
    probePath: "meta/servers",
    isStaging: () => regionService.isStagingBackend(),
    logger: loggerFactory.createLogger("api-base")
  });
  container.bind("apiBaseResolver", apiBaseResolver);
  regionService.onChange(() => {
    apiBaseResolver.invalidate();
  });
  let authRef = null;
  const httpClient = new HttpClient({
    resolver: apiBaseResolver,
    logger: loggerFactory.createLogger("http"),
    getSelectedLanguage: () => prefsStorage.get("settings.locale", "ru"),
    onUnauthorized: () => {
      authRef?.handleUnauthorized();
    }
  });
  container.bind("httpClient", httpClient);
  const tokenStore = new TokenStore({
    secure: secureStorage,
    prefs: prefsStorage,
    logger: loggerFactory.createLogger("token-store"),
    backendId: () => regionService.isStagingBackend() ? "staging" : "prod"
  });
  container.bind("tokenStore", tokenStore);
  const authLogger = loggerFactory.createLogger("auth");
  const auroraAuthClient = new AuroraAuthClient({ baseUrl: process.env.AURORA_AUTH_BASE ?? "http://127.0.0.1:3000", logger: authLogger });
  container.bind("auroraAuthClient", auroraAuthClient);
  const authService = new AuthService({
    http: httpClient, aurora: auroraAuthClient, tokens: tokenStore, logger: authLogger,
    captchaKeys: env.captchaKeys, isStagingBackend: () => regionService.isStagingBackend(),
    getRegion: () => regionService.get()
  });
  container.bind("authService", authService);
  authRef = authService;
  regionService.onChange(() => {
    tokenStore.dropInMemorySession();
    void authService.restoreSession().catch((err) => {
      authLogger.warn("restoreSession after region change failed", {
        error: err instanceof Error ? err.message : String(err)
      });
    });
  });
  shutdown.register(() => {
    authService.dispose();
  });
  const masterlistService = new MasterlistService({
    http: httpClient,
    logger: loggerFactory.createLogger("masterlist"),
    getCurrentProject: () => projectService.get(),
    getRegion: () => regionService.get(),
    // Свёрнутое окно не поллим — опрашиваем состояние main-окна лениво на
    // каждом тике (как windowState.isMinimized у орига).
    isWindowMinimized: () => windowManager.getByRole("main")?.isMinimized() ?? false
  });
  container.bind("masterlistService", masterlistService);
  regionService.onChange(() => {
    masterlistService.invalidate();
  });
  shutdown.register(() => {
    masterlistService.stop();
  });
  const newsLogger = loggerFactory.createLogger("news");
  const getNewsProject = () => projectService.get() ?? "majestic";
  const getNewsRegion = () => regionService.get();
  const newsService = new HttpNewsSource({
    http: httpClient,
    logger: newsLogger,
    getCurrentProject: getNewsProject,
    getRegion: getNewsRegion,
    getAccessToken: () => authService.getAccessToken()
  });
  container.bind("newsService", newsService);
  const gameInstallService = new GameInstallService({
    prefs: prefsStorage,
    logger: loggerFactory.createLogger("game-install")
  });
  container.bind("gameInstallService", gameInstallService);
  const hashCacheService = new HashCacheService({
    logger: loggerFactory.createLogger("hash-cache")
  });
  container.bind("hashCacheService", hashCacheService);
  shutdown.register(async () => {
    await hashCacheService.flush();
  });
  const downloadService = new DownloadService({
    logger: loggerFactory.createLogger("downloads"),
    hashCache: hashCacheService
  });
  container.bind("downloadService", downloadService);
  shutdown.register(async () => {
    await downloadService.cancel();
  });
  const gameFilesService = new GameFilesService({
    logger: loggerFactory.createLogger("game-files")
  });
  container.bind("gameFilesService", gameFilesService);
  const branchAccessClient = new BranchAccessClient({
    logger: loggerFactory.createLogger("branch-access")
  });
  const backupService = new BackupService({
    logger: loggerFactory.createLogger("backup")
  });
  container.bind("backupService", backupService);
  const gtaPathSanitizer = new GtaPathSanitizer({
    logger: loggerFactory.createLogger("gta-path")
  });
  container.bind("gtaPathSanitizer", gtaPathSanitizer);
  const gameFolderService = new GameFolderService({
    prefs: prefsStorage,
    logger: loggerFactory.createLogger("game-folder"),
    sudoExec: sudoPrompt.exec.bind(sudoPrompt)
  });
  container.bind("gameFolderService", gameFolderService);
  const gameMigrationService = new GameMigrationService({
    logger: loggerFactory.createLogger("game-migration"),
    gameFolder: gameFolderService,
    stateFilePath: join(app.getPath("userData"), "migration-state.json"),
    sudoExec: sudoPrompt.exec.bind(sudoPrompt)
  });
  container.bind("gameMigrationService", gameMigrationService);
  const serverConnectService = new ServerConnectService({
    logger: loggerFactory.createLogger("server-connect")
  });
  container.bind("serverConnectService", serverConnectService);
  const patcherService = new PatcherService({
    logger: loggerFactory.createLogger("patcher")
  });
  container.bind("patcherService", patcherService);
  const modsApiClient = new ModsApiClient({
    logger: loggerFactory.createLogger("mods-api"),
    releaseChannel: env.releaseChannel,
    isStaging: () => regionService.isStagingBackend(),
    getAccessToken: () => authService.getAccessToken(),
    getRegion: () => regionService.get(),
    getLanguage: () => prefsStorage.get("settings.locale", "ru"),
    getCurrentProject: () => projectService.get() ?? "majestic",
    onUnauthorized: () => {
      authService.handleUnauthorized();
    },
    useLegacyCdn: USE_LEGACY_MODS_CDN
    // LEGACY_MODS_CDN
  });
  const modsService = new ModsService({
    logger: loggerFactory.createLogger("mods"),
    registry: createRegistryModStore(loggerFactory.createLogger("mods-registry")),
    downloads: downloadService,
    api: modsApiClient,
    isGameProcessAlive
  });
  container.bind("modsService", modsService);
  const developerService = new DeveloperService({
    logger: loggerFactory.createLogger("developer"),
    registry: createRegistryDeveloperStore(loggerFactory.createLogger("developer-registry")),
    releaseChannel: env.releaseChannel
  });
  container.bind("developerService", developerService);
  const permissionsRepairService = new PermissionsRepairService({
    logger: loggerFactory.createLogger("permissions-repair"),
    gameFolder: gameFolderService,
    sudoExec: sudoPrompt.exec.bind(sudoPrompt)
  });
  const gameRegistryLogger = loggerFactory.createLogger("game-registry");
  const gameService = new GameService({
    logger: loggerFactory.createLogger("game"),
    prefs: prefsStorage,
    auth: authService,
    install: gameInstallService,
    gameFiles: gameFilesService,
    branchAccess: branchAccessClient,
    releaseChannel: env.releaseChannel,
    downloads: downloadService,
    backup: backupService,
    gtaPathSanitizer,
    gameFolder: gameFolderService,
    serverConnect: serverConnectService,
    patcher: patcherService,
    developer: developerService,
    permissionsRepair: permissionsRepairService,
    clearVerifyIndex: () => hashCacheService.clear(),
    getCurrentProject: () => projectService.get() ?? "majestic",
    getLauncherIcon: makeLauncherIconLoader(env.releaseChannel, loggerFactory.createLogger("game")),
    modsAutoUpdate: async () => {
      const result = await modsService.checkAndUpdate();
      if (result.updated.length > 0 || result.removed.length > 0 || result.failed.length > 0) {
        loggerFactory.createLogger("game").info("mods auto-update completed", {
          updated: result.updated.length,
          removed: result.removed.length,
          failed: result.failed.length
        });
      }
    },
    // §13: внутриигровой лаунчер (client.dll) читает этот ключ для Continue
    // Game — пишем id запускаемого сервера тем же writeRegSz, что и installedModsList.
    setLastVisitedServer: async (serverId) => {
      await writeRegSz(
        "HKCU\\SOFTWARE\\MAJESTIC-LAUNCHER",
        "lastVisitedServerID",
        serverId,
        gameRegistryLogger
      );
    }
  });
  container.bind("gameService", gameService);
  const fiveMService = new FiveMService({
    auth: authService,
    install: gameInstallService,
    prefs: prefsStorage,
    logger: loggerFactory.createLogger("fivem"),
    serverAddress: process.env.AURORA_FIVEM_SERVER ?? ""
  });
  container.bind("fiveMService", fiveMService);
  modsService.attachGameBusyCheck(() => gameService.isBusy());
  const crashService = new CrashService({
    logger: loggerFactory.createLogger("crash"),
    env,
    prefs: prefsStorage,
    isGameAlive: isGameProcessAlive,
    getGtaPlatform: async () => {
      const install = gameInstallService.get();
      if (install === null) return void 0;
      const resolved = await resolveGtaPlatformFromFolder(install.path, install.source);
      return toPatcherPlatform(resolved ?? install.source);
    },
    getHardwareContext: async () => {
      try {
        const info = await patcherService.getSystemInfo();
        return {
          gpu: info.gpu,
          cpu: info.cpu,
          memory: info.memory,
          sliEnabled: info.sli
        };
      } catch {
        return void 0;
      }
    }
  });
  container.bind("crashService", crashService);
  const maintenanceService = new MaintenanceService({
    logger: loggerFactory.createLogger("maintenance"),
    permissionsRepair: permissionsRepairService,
    hashCache: hashCacheService,
    assetCacheDir: assetCacheDir()
  });
  container.bind("maintenanceService", maintenanceService);
  const crashHookLogger = loggerFactory.createLogger("crash-hook");
  gameService.onChange((state) => {
    if (state.kind === "exited") {
      void crashService.scanAndUpload({ fresh: true }).catch((err) => {
        crashHookLogger.warn("crashService: post-exit scan threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      });
    }
  });
  return container;
}
