import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { app } from "electron";
import { isInternalChannel } from "../../shared/env/releaseChannel";
import { multiplayerRoot } from "../backup/BackupService";
import { LAST_LAUNCHED_SERVER_ID_KEY, NEED_RESOURCE_CHECK_PENDING_KEY } from "../crash/CrashService";
import { GameFilesError, PUBLIC_BRANCHES } from "../gameFiles/GameFilesService";
import { fsErrorCode, isAclErrorCode, probeWritableDirs, probeWritableFiles } from "../platform/acl";
import { ServerConnectError } from "../serverConnect/ServerConnectService";
import { cacheRootFor } from "../services/gameFolder/GameFolderService";
import { resolveGtaPlatformFromFolder } from "./drm";
import { hostingAuthPing } from "./hostingPing";
import { CONFIG_FILE_NAME } from "./launchConfig";
import { mapPatcherError } from "./patcherErrors";
import { detectGameLaunchStage, killGameProcesses } from "./processes";
import { writeServerPermissions } from "./serverPermissions";

export class GameService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  state = { kind: "idle" };
  listeners = /* @__PURE__ */ new Set();
  /** Ставится в cancel(), чтобы ближайший чекпоинт в play() оборвал пайплайн. */
  cancellationToken = false;
  /**
   * Абортит подготовку бэкапа в полёте. В отличие от download/serverFiles
   * (там AbortController'ом владеет DownloadService), шаг бэкапа гоняет
   * собственный net.request + хэш — ему нужен свой сигнал, иначе отмена на
   * `preparingBackup` сработала бы только ПОСЛЕ докачки ~58 МБ GTA5.exe.
   * Создаётся перед шагом, абортится из cancel().
   */
  backupAbort = null;
  /**
   * Абортит получение connect.json в полёте (ServerConnectService.resolve).
   * Без него отмена на фазе `serverConnect` догоняла бы только ПОСЛЕ того, как
   * гонка ×4 + ретраи сами отстреляются (секунды таймаутов). Создаётся перед
   * шагом, абортится из cancel().
   */
  serverConnectAbort = null;
  /**
   * Инкрементится в начале каждого `play()`. Ловит гонку «cancel → сразу
   * новый play()»: хвост старого пайплайна, зависший на await, после
   * пробуждения видит чужую генерацию и молча выходит — state уже
   * принадлежит новому запуску, и даже cancellationToken может относиться
   * к отмене НОВОГО запуска, а не нашего. Пост-отменный свип игровых
   * процессов тоже захватывает генерацию и не трогает честный релонч.
   */
  launchGeneration = 0;
  /**
   * Не даём двум свипам крутиться параллельно: двойной клик по отмене в
   * окне patching иначе запускал бы два цикла по 8 × 12 taskkill-спавнов —
   * безвредно, но пара сотен лишних процессов на ровном месте.
   */
  sweepInFlight = false;
  getState() {
    return this.state;
  }
  /**
   * true пока запуск в полёте (НЕ idle / exited / failed) — инверсия
   * `isLaunchAllowed()`. ModsService по этому флагу блокирует
   * install/uninstall во время запуска: патчер читает папку resources,
   * мутировать её под ним небезопасно.
   */
  isBusy() {
    return !this.isLaunchAllowed();
  }
  onChange(cb) {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }
  /**
   * Начать запуск. No-op если запуск уже в полёте
   * (state !== 'idle' && !== 'exited' && !== 'failed').
   */
  async play(input) {
    if (!this.isLaunchAllowed()) {
      this.deps.logger.info("game.play ignored — launch already in flight", {
        currentState: this.state.kind,
        requested: input.serverId
      });
      return;
    }
    this.cancellationToken = false;
    const generation = ++this.launchGeneration;
    this.transition({ kind: "preflight", serverId: input.serverId });
    const gameFolder = this.deps.gameFolder.getGameFolder();
    if (gameFolder === null) {
      this.fail(
        input.serverId,
        "game-folder-failed",
        `disk "${this.deps.gameFolder.getSelectedDisk() ?? "<unset>"}" not writable`
      );
      return;
    }
    let install = this.deps.install.get();
    if (install === null) {
      const candidates = await this.deps.install.detect();
      const best = candidates[0];
      if (best) {
        this.deps.logger.info("game.play: auto-persisting detected install", {
          source: best.source,
          path: best.path,
          candidateCount: candidates.length
        });
        const setResult = await this.deps.install.setPath(best);
        if (setResult.ok) {
          install = this.deps.install.get();
        }
      }
      if (this.isStaleLaunch(generation, "detect")) return;
    }
    if (install === null) {
      this.fail(input.serverId, "no-install", "GTA V install not configured");
      return;
    }
    const validation = await this.deps.install.validate(install.path);
    if (this.isStaleLaunch(generation, "validate")) return;
    if (!validation.ok) {
      if (validation.reason === "enhanced-version") {
        this.fail(input.serverId, "gta-enhanced", "GTA V Enhanced detected — Legacy required");
        return;
      }
      this.fail(input.serverId, "install-invalid", `validation failed: ${validation.reason}`);
      return;
    }
    const derivedPlatform = await resolveGtaPlatformFromFolder(
      install.path,
      install.source,
      this.deps.logger
    );
    if (this.isStaleLaunch(generation, "derive-platform")) return;
    if (derivedPlatform !== null && derivedPlatform !== install.source) {
      this.deps.logger.info("game.play: overriding store platform from folder contents", {
        persistedSource: install.source,
        derivedPlatform,
        path: install.path
      });
      install = { ...install, source: derivedPlatform };
    } else if (derivedPlatform === null) {
      this.deps.logger.warn("game.play: no store-platform marker in GTA folder, keeping source", {
        source: install.source,
        path: install.path
      });
    }
    const accessToken = await this.deps.auth.acquireLaunchToken();
    if (this.isStaleLaunch(generation, "auth-token")) return;
    if (accessToken === null || accessToken.length === 0) {
      this.fail(input.serverId, "no-auth", "no access token — please sign in again");
      return;
    }
    if (this.cancellationToken) {
      this.deps.logger.info("game.play cancelled during preflight (early)");
      this.transition({ kind: "idle" });
      return;
    }
    const killed = await killGameProcesses(this.deps.logger);
    this.deps.logger.info("game.play: zombie process sweep", {
      killedCount: killed.length,
      killed
    });
    const sanitize = await this.deps.gtaPathSanitizer.cleanIfNeeded(install.path);
    if (this.isStaleLaunch(generation, "sanitize")) return;
    if (!sanitize.ok) {
      this.fail(
        input.serverId,
        sanitize.reason,
        `${sanitize.message} (files: ${sanitize.files.join(", ")})`
      );
      return;
    }
    if (sanitize.cleanedFiles.length > 0) {
      this.deps.logger.info("game.play: cleaned blocking files", {
        files: sanitize.cleanedFiles
      });
    }
    if (this.cancellationToken) {
      this.deps.logger.info("game.play cancelled during preflight");
      this.transition({ kind: "idle" });
      return;
    }
    const multiplayerPath = multiplayerRoot();
    let aclHealAttempted = false;
    const probeDirs = [gameFolder, cacheRootFor(gameFolder), multiplayerPath];
    let brokenDirs = await probeWritableDirs(probeDirs, this.deps.logger);
    if (this.isStaleLaunch(generation, "acl-probe")) return;
    if (this.cancellationToken) {
      this.deps.logger.info("game.play cancelled during acl probe");
      this.transition({ kind: "idle" });
      return;
    }
    if (brokenDirs.length > 0) {
      aclHealAttempted = true;
      const healed = await this.healAcls(brokenDirs);
      if (this.isStaleLaunch(generation, "acl-heal")) return;
      if (this.cancellationToken) {
        this.deps.logger.info("game.play cancelled during acl heal");
        this.transition({ kind: "idle" });
        return;
      }
      if (healed) {
        brokenDirs = await probeWritableDirs(probeDirs, this.deps.logger);
        if (this.isStaleLaunch(generation, "acl-reprobe")) return;
      }
      if (!healed || brokenDirs.length > 0) {
        this.fail(input.serverId, "permissions-failed", describeAclBreaks(brokenDirs));
        return;
      }
    }
    if (this.deps.modsAutoUpdate !== void 0) {
      try {
        await this.deps.modsAutoUpdate();
      } catch (err) {
        this.deps.logger.warn("game.play mods auto-update threw — continuing launch", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
      if (this.isStaleLaunch(generation, "mods-auto-update")) return;
      if (this.cancellationToken) {
        this.deps.logger.info("game.play cancelled during mods auto-update");
        this.transition({ kind: "idle" });
        return;
      }
    }
    const dev = this.deps.developer.getAll();
    const effectiveBranch = isInternalChannel(this.deps.releaseChannel) ? dev.branch : input.serverBranch;
    const needsBranchToken = isInternalChannel(this.deps.releaseChannel) && !PUBLIC_BRANCHES.includes(effectiveBranch) && !dev.skipBranchCheck;
    const branchSigner = needsBranchToken ? (urls) => this.deps.branchAccess.signUrls(urls, dev.cdnToken) : void 0;
    if (needsBranchToken) {
      this.deps.logger.info("game.play: custom branch requires cdn token signing", {
        branch: effectiveBranch,
        tokenLength: dev.cdnToken.length
      });
    }
    const effectiveDebug = dev.debug && input.serverIsTest;
    try {
      await mkdir(multiplayerPath, { recursive: true });
    } catch (err) {
      if (this.isStaleLaunch(generation, "mkdir-multiplayer")) return;
      this.fail(
        input.serverId,
        "download-failed",
        `cannot create multiplayer folder: ${err instanceof Error ? err.message : String(err)}`
      );
      return;
    }
    if (this.isStaleLaunch(generation, "mkdir-multiplayer")) return;
    if (!dev.skipBranchCheck) {
      this.transition({ kind: "downloading", serverId: input.serverId });
      let manifest;
      try {
        manifest = await this.deps.gameFiles.resolve(
          effectiveBranch,
          branchSigner !== void 0 ? { signer: branchSigner } : void 0
        );
      } catch (err) {
        if (this.cancellationToken) {
          this.deps.logger.info("game.play cancelled during downloading (manifest threw)");
          this.transition({ kind: "idle" });
          return;
        }
        const reason = err instanceof GameFilesError ? err.reason : "unknown";
        this.fail(
          input.serverId,
          reason === "cdn-token" ? "cdn-token" : "manifest-error",
          `${reason}: ${err instanceof Error ? err.message : String(err)}`
        );
        return;
      }
      if (this.isStaleLaunch(generation, "downloading-pre-start")) return;
      if (this.cancellationToken) {
        this.deps.logger.info("game.play cancelled during downloading (pre-start)");
        this.transition({ kind: "idle" });
        return;
      }
      let downloadResult;
      try {
        downloadResult = await this.runManifestDownload(
          manifest,
          multiplayerPath,
          input.serverId,
          branchSigner
        );
      } catch (err) {
        this.fail(
          input.serverId,
          "download-failed",
          err instanceof Error ? err.message : String(err)
        );
        return;
      }
      if (this.resolvePhaseCompletion(
        downloadResult,
        generation,
        input.serverId,
        "download-failed",
        "downloading"
      ) === "stop") {
        return;
      }
    } else {
      this.deps.logger.info("game.play: skipBranchCheck — skipping client-file verification");
    }
    this.transition({ kind: "preparingBackup", serverId: input.serverId });
    this.backupAbort = new AbortController();
    const backupResult = await this.deps.backup.prepare(install, this.backupAbort.signal);
    this.backupAbort = null;
    if (this.isStaleLaunch(generation, "backup")) return;
    if (this.cancellationToken) {
      this.deps.logger.info("game.play cancelled during backup");
      this.transition({ kind: "idle" });
      return;
    }
    if (!backupResult.ok) {
      this.fail(input.serverId, backupResult.reason, backupResult.message);
      return;
    }
    this.transition({ kind: "serverConnect", serverId: input.serverId });
    this.serverConnectAbort = new AbortController();
    let connectInfo;
    try {
      connectInfo = await this.deps.serverConnect.resolve(
        input.serverIp,
        this.serverConnectAbort.signal
      );
    } catch (err) {
      if (this.cancellationToken) {
        this.deps.logger.info("game.play cancelled during serverConnect (threw)");
        this.transition({ kind: "idle" });
        return;
      }
      const reason = err instanceof ServerConnectError ? err.reason : "unknown";
      this.fail(
        input.serverId,
        "connect-info-failed",
        `${reason}: ${err instanceof Error ? err.message : String(err)}`
      );
      return;
    } finally {
      this.serverConnectAbort = null;
    }
    if (this.isStaleLaunch(generation, "serverConnect")) return;
    if (this.cancellationToken) {
      this.deps.logger.info("game.play cancelled after serverConnect");
      this.transition({ kind: "idle" });
      return;
    }
    const cacheRoot = cacheRootFor(gameFolder);
    let mkdirFailure = await this.makeCacheSubfolders(cacheRoot, connectInfo);
    if (mkdirFailure !== null && isAclErrorCode(mkdirFailure.code) && !aclHealAttempted) {
      aclHealAttempted = true;
      const healed = await this.healAcls([
        { path: cacheRoot, code: mkdirFailure.code, kind: "dir" }
      ]);
      if (this.isStaleLaunch(generation, "acl-heal-cache")) return;
      if (this.cancellationToken) {
        this.deps.logger.info("game.play cancelled during acl heal");
        this.transition({ kind: "idle" });
        return;
      }
      if (healed) {
        mkdirFailure = await this.makeCacheSubfolders(cacheRoot, connectInfo);
        if (this.isStaleLaunch(generation, "acl-heal-cache-retry")) return;
      }
    }
    if (mkdirFailure !== null) {
      this.fail(
        input.serverId,
        isAclErrorCode(mkdirFailure.code) ? "permissions-failed" : "unknown",
        `cannot create cache folders: ${mkdirFailure.message}`
      );
      return;
    }
    const permissionFiles = [
      join(cacheRoot, connectInfo.serverHash, "permissions"),
      join(cacheRoot, connectInfo.sharedHash, "permissions")
    ];
    let brokenFiles = await probeWritableFiles(permissionFiles, this.deps.logger);
    if (this.isStaleLaunch(generation, "acl-probe-files")) return;
    if (brokenFiles.length > 0) {
      if (!aclHealAttempted) {
        const healed = await this.healAcls(brokenFiles);
        if (this.isStaleLaunch(generation, "acl-heal-files")) return;
        if (this.cancellationToken) {
          this.deps.logger.info("game.play cancelled during acl heal");
          this.transition({ kind: "idle" });
          return;
        }
        if (healed) {
          brokenFiles = await probeWritableFiles(permissionFiles, this.deps.logger);
          if (this.isStaleLaunch(generation, "acl-reprobe-files")) return;
        }
      }
      if (brokenFiles.length > 0) {
        this.fail(input.serverId, "permissions-failed", describeAclBreaks(brokenFiles));
        return;
      }
    }
    if (!connectInfo.skipResources && !dev.skipServerResourcesCheck && connectInfo.manifest.files.length > 0) {
      this.transition({ kind: "serverFiles", serverId: input.serverId });
      const sharedCacheDir = join(cacheRoot, connectInfo.sharedHash);
      let serverFilesResult;
      try {
        serverFilesResult = await this.runManifestDownload(
          connectInfo.manifest,
          sharedCacheDir,
          input.serverId
        );
      } catch (err) {
        this.fail(
          input.serverId,
          "server-files-failed",
          err instanceof Error ? err.message : String(err)
        );
        return;
      }
      if (this.resolvePhaseCompletion(
        serverFilesResult,
        generation,
        input.serverId,
        "server-files-failed",
        "serverFiles"
      ) === "stop") {
        return;
      }
    } else {
      this.deps.logger.info("game.play: serverFiles skipped", {
        earlyAuth: connectInfo.skipResources,
        devSkip: dev.skipServerResourcesCheck,
        files: connectInfo.manifest.files.length
      });
    }
    try {
      await this.writeMajesticConfig(multiplayerPath, install.path, gameFolder, effectiveDebug);
    } catch (err) {
      this.fail(
        input.serverId,
        "unknown",
        `cannot write majestic.json: ${err instanceof Error ? err.message : String(err)}`
      );
      return;
    }
    const permResult = await writeServerPermissions(gameFolder, this.deps.logger);
    this.deps.logger.info("game.play: wrote permissions files", permResult);
    hostingAuthPing(connectInfo.hostIp, this.deps.logger);
    if (this.isStaleLaunch(generation, "pre-patching")) return;
    if (this.cancellationToken) {
      this.deps.logger.info("game.play cancelled before patching");
      this.transition({ kind: "idle" });
      return;
    }
    const enableModSupport = this.deps.prefs.get("settings.enableModSupport", false);
    const skipModVersionCheck = this.deps.prefs.get("settings.skipModVersionCheck", false);
    const theme = this.deps.getCurrentProject() === "ro" ? "crmp" : "majestic";
    const rawPending = this.deps.prefs.get(NEED_RESOURCE_CHECK_PENDING_KEY, "");
    const pendingScope = rawPending === true ? "*" : typeof rawPending === "string" ? rawPending : "";
    const resourceCrashPending = pendingScope === "*" || pendingScope === input.serverId;
    if (resourceCrashPending) {
      this.deps.prefs.set(NEED_RESOURCE_CHECK_PENDING_KEY, "");
      this.deps.logger.info("game.play: post-crash needResourceCheck self-heal armed", {
        scope: pendingScope
      });
    }
    const needResourceCheck = connectInfo.skipResources || dev.skipServerResourcesCheck || connectInfo.manifest.files.length === 0 || resourceCrashPending;
    const iconBase64 = await this.deps.getLauncherIcon();
    this.deps.prefs.set(LAST_LAUNCHED_SERVER_ID_KEY, input.serverId);
    this.deps.logger.info("game.play: starting patcher", {
      gtaPath: install.path,
      gtaPlatform: install.source,
      multiplayerPath,
      effectiveBranch,
      serverId: input.serverId,
      serverName: input.serverName,
      serverIp: input.serverIp,
      serverIsTest: input.serverIsTest,
      theme,
      enableModSupport,
      skipModVersionCheck,
      debug: effectiveDebug,
      needResourceCheck,
      skipBranchCheck: dev.skipBranchCheck,
      skipServerResourcesCheck: dev.skipServerResourcesCheck,
      launcherPathSet: app.isPackaged,
      authTokenLength: accessToken.length,
      earlyAuth: connectInfo.skipResources,
      filesCount: connectInfo.manifest.files.length,
      totalBytes: connectInfo.manifest.files.reduce((acc, f) => acc + f.size, 0),
      hostIp: connectInfo.hostIp
    });
    this.transition({
      kind: "patching",
      serverId: input.serverId,
      // Стартовая фаза, пока аддон не прислал первый progress-ивент.
      phase: "checking_processes"
    });
    if (this.deps.onLaunching) {
      try {
        this.deps.onLaunching();
      } catch (err) {
        this.deps.logger.warn("onLaunching hook threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
    if (input.serverId) await this.deps.setLastVisitedServer?.(input.serverId);
    const stopStagePoll = this.startLaunchStagePolling(input.serverId);
    try {
      const result = await this.deps.patcher.patchGame(
        {
          gtaPath: install.path,
          gtaPlatform: install.source,
          serverIp: input.serverIp,
          serverId: input.serverId,
          serverPassword: "",
          serverName: input.serverName,
          multiplayerPath,
          // По `launcherPath` патчер перезапускает лаунчер после выхода из
          // игры (синк сессии). В packaged-сборке это `Majestic Launcher
          // Alpha.exe` (или аналог по каналу) — он сам поднимает свой
          // app-бандл.
          //
          // В `npm run dev` `app.getPath('exe')` — голый
          // `node_modules\electron\dist\electron.exe`. Его запуск без
          // аргументов показывает дефолтный welcome-экран Electron, не наше
          // приложение — чисто косметический dev-артефакт, но сбивает на
          // смоуках. Передаём пустую строку, чтобы аддон скипнул respawn в
          // dev (дев-процессом и так рулит разработчик, авторестарт не
          // нужен).
          launcherPath: app.isPackaged ? app.getPath("exe") : "",
          authAccessToken: accessToken,
          // Дев «Включить отладку (debug)» — false на проде (нейтрализовано)
          // И только на тестовых серверах (ТЗ).
          debug: effectiveDebug,
          // Флаги графических модов — из Настройки → Моды (те же prefs, что
          // пишет renderer-стор). Дефолты зеркалят прод-лаунчер
          // (`config.js` / `Config.cpp`): оба выключены, пока юзер не
          // включил. Вычислены выше вместе с остальными launch-инпутами.
          enableModSupport,
          skipModVersionCheck,
          needResourceCheck,
          theme,
          iconBase64
        },
        (progress) => {
          if (this.state.kind === "patching" && this.state.serverId === input.serverId) {
            this.transition({
              kind: "patching",
              serverId: input.serverId,
              phase: progress.phase
            });
          }
        }
      );
      if (!result.success) {
        if (this.isStaleLaunch(generation, "patching")) return;
        if (this.cancellationToken) {
          this.deps.logger.info("game.play cancelled during patching");
          this.transition({ kind: "idle" });
          return;
        }
        const { reason, message } = mapPatcherError(result.error);
        this.fail(input.serverId, reason, message);
        return;
      }
      if (this.isStaleLaunch(generation, "patching-success")) return;
      if (this.cancellationToken) {
        this.deps.logger.info("game.play cancelled despite patcher success — sweeping");
        this.transition({ kind: "idle" });
        void this.sweepGameProcessesAfterCancel(generation);
        return;
      }
      this.transition({ kind: "running", serverId: input.serverId });
      this.transition({ kind: "exited", serverId: input.serverId, success: true });
      if (this.deps.onExited) {
        try {
          this.deps.onExited();
        } catch (err) {
          this.deps.logger.warn("onExited hook threw", {
            error: err instanceof Error ? err.message : String(err)
          });
        }
      }
    } catch (err) {
      if (this.isStaleLaunch(generation, "patching-threw")) return;
      if (this.cancellationToken) {
        this.deps.logger.info("game.play cancelled during patching (threw)");
        this.transition({ kind: "idle" });
        return;
      }
      const msg = err instanceof Error ? err.message : String(err);
      this.fail(input.serverId, "unknown", msg);
    } finally {
      stopStagePoll();
    }
  }
  /**
   * Поллер стадий запуска — стопгап, пока нативный аддон не шлёт реальных
   * фаз (`PatcherService.patchGame` зовёт `onProgress` только на будущем
   * бинаре с `patchMultiplayerWithProgress`; см. CLAUDE.md §3.10/§13). Раз
   * аддон молчит, выводим стадию из НАБЛЮДАЕМЫХ сигналов — `tasklist`
   * каждую секунду говорит, поднят ли процесс GTA и есть ли у него окно — и
   * двигаем тот же `state.phase`, что двигал бы аддон. Когда аддон начнёт
   * слать фазы через `onProgress` — поллер можно убрать, маппинг в модалке
   * уже накрывает все 8 фаз.
   *
   * Возвращает стоп-функцию; зовётся из `finally` вокруг `patchGame`.
   */
  startLaunchStagePolling(serverId) {
    const STAGE_PHASE = {
      launching: "checking_processes",
      waitingWindow: "waiting_for_window",
      windowReady: "validating_mods"
    };
    let stopped = false;
    let lastPhase = "checking_processes";
    const tick = async () => {
      let stage;
      try {
        stage = await detectGameLaunchStage();
      } catch {
        return;
      }
      if (stopped) return;
      const phase = STAGE_PHASE[stage];
      if (phase === lastPhase) return;
      if (this.state.kind === "patching" && this.state.serverId === serverId) {
        lastPhase = phase;
        this.deps.logger.info("game.play: launch stage", { stage, phase });
        this.transition({ kind: "patching", serverId, phase });
      }
    };
    void tick();
    const timer = setInterval(() => void tick(), 1e3);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }
  cancel() {
    this.cancellationToken = true;
    if (this.state.kind === "preflight") {
      this.deps.logger.info("game.cancel during preflight");
      this.transition({ kind: "idle" });
    } else if (this.state.kind === "downloading" || this.state.kind === "serverFiles") {
      this.deps.logger.info("game.cancel during file transfer", { phase: this.state.kind });
      void this.deps.downloads.cancel();
    } else if (this.state.kind === "preparingBackup") {
      this.deps.logger.info("game.cancel during backup");
      this.backupAbort?.abort();
    } else if (this.state.kind === "patching") {
      this.deps.logger.info("game.cancel during patching");
      this.deps.patcher.cancel();
      void this.sweepGameProcessesAfterCancel(this.launchGeneration);
    } else if (this.state.kind === "serverConnect") {
      this.deps.logger.info("game.cancel during serverConnect");
      this.serverConnectAbort?.abort();
    }
  }
  /**
   * Многократно добивает stray-процессы игры после отмены mid-patch. RGL
   * может заспавнить `GTA5.exe` через несколько секунд после убийства
   * воркера патчера — одиночный свип гонку проигрывает. Свипаем с
   * фиксированным шагом в коротком окне (RGL убиваем тоже, чтобы ему было
   * нечем спавнить игру).
   *
   * Выход из свипа — НЕ по смене генерации, а когда более новый заход реально
   * спавнит свою игру (`gameSpawnInProgress`: patching/running/exited). Иначе
   * при «отмена → сразу новый заход» свип умирал на первой же итерации, и
   * поздний RGL-спавн ванильной GTA от отменённого патча переживал и всю
   * закачку нового сервера, и его единственный preflight-килл. Пока новый
   * заход в preflight/download — добиваем stray; легитимную игру нового захода
   * (с момента его patching) не трогаем.
   */
  async sweepGameProcessesAfterCancel(generation) {
    if (this.sweepInFlight) return;
    this.sweepInFlight = true;
    try {
      const SWEEPS = 8;
      const INTERVAL_MS = 1500;
      for (let i = 0; i < SWEEPS; i += 1) {
        if (this.launchGeneration !== generation && this.gameSpawnInProgress()) return;
        try {
          const killed = await killGameProcesses(this.deps.logger);
          if (killed.length > 0) {
            this.deps.logger.info("game.cancel: swept stray game processes", {
              attempt: i,
              killed
            });
          }
        } catch (err) {
          this.deps.logger.warn("game.cancel: process sweep threw", {
            error: err instanceof Error ? err.message : String(err)
          });
        }
        if (i < SWEEPS - 1) {
          await new Promise((resolve) => {
            const t = setTimeout(resolve, INTERVAL_MS);
            t.unref();
          });
        }
      }
    } finally {
      this.sweepInFlight = false;
    }
  }
  /**
   * true, когда какой-либо заход на стадии спавна/жизни игрового процесса
   * (`patching` — патчер уже мог попросить RGL поднять `GTA5.exe`; `running`
   * — игра поднята; `exited` — у нас всегда `success`, игра запущена). В этих
   * состояниях живой GTA — НАШ легитимный, и пост-отменный свип его не трогает.
   */
  gameSpawnInProgress() {
    return this.state.kind === "patching" || this.state.kind === "running" || this.state.kind === "exited";
  }
  /**
   * true когда этот пайплайн пережил «cancel + новый play()» — state уже
   * принадлежит новому запуску, и трогать его (transition/fail) нельзя.
   * Проверяется ПЕРЕД cancellationToken на каждом чекпоинте: токен после
   * перезапуска может относиться к отмене НОВОГО запуска, не нашего.
   */
  isStaleLaunch(generation, phase) {
    if (this.launchGeneration === generation) return false;
    this.deps.logger.info("game.play superseded by a newer launch — bailing silently", { phase });
    return true;
  }
  /**
   * Общий маппинг terminal-результата манифест-фазы (клиентские файлы /
   * серверные ресурсы): cancelled → чистый idle, disk-space → своя ошибка
   * (generic-совет «проверь соединение» бесполезен при забитом диске),
   * прочие failure → `failReason` фазы, после ok — пост-чек отмены.
   * Один кусок кода на обе фазы, чтобы будущая правка маппинга (например,
   * новая причина) не разъехалась между ними. Возвращает 'stop', когда
   * play() должен выйти.
   */
  resolvePhaseCompletion(completion, generation, serverId, failReason, phaseLabel) {
    if (this.isStaleLaunch(generation, phaseLabel)) return "stop";
    if (!completion.ok) {
      if (completion.reason === "cancelled") {
        this.deps.logger.info(`game.play cancelled during ${phaseLabel}`);
        this.transition({ kind: "idle" });
        return "stop";
      }
      if (completion.reason === "disk-space") {
        this.fail(serverId, "disk-space", completion.message);
        return "stop";
      }
      if (completion.reason === "disk-error" && /EPERM|EACCES/.test(completion.message)) {
        this.fail(serverId, "permissions-failed", completion.message);
        return "stop";
      }
      this.fail(serverId, failReason, completion.message);
      return "stop";
    }
    if (this.cancellationToken) {
      this.deps.logger.info(`game.play cancelled after ${phaseLabel} completed`);
      this.transition({ kind: "idle" });
      return "stop";
    }
    return "ok";
  }
  /**
   * Новый запуск разрешён когда:
   *   - idle (ничего не происходит)
   *   - exited (прошлый запуск завершился, юзер снова жмёт Play)
   *   - failed (прошлый сломался, юзер ретраит)
   * Запрещён на preflight / downloading / patching / running — там висит
   * async-операция, пересекаться с которой нельзя.
   */
  isLaunchAllowed() {
    return this.state.kind === "idle" || this.state.kind === "exited" || this.state.kind === "failed";
  }
  async healAcls(broken) {
    this.deps.logger.warn("game.play: broken file access detected, requesting elevated repair", {
      broken: broken.map((b) => `${b.kind} ${b.path}: ${b.code}`)
    });
    const result = await this.deps.permissionsRepair.repair();
    if (!result.ok) {
      this.deps.logger.warn("game.play: permissions repair failed", { error: result.error });
      return false;
    }
    try {
      await this.deps.clearVerifyIndex();
    } catch (err) {
      this.deps.logger.warn("game.play: verify index clear failed after repair", {
        error: err instanceof Error ? err.message : String(err)
      });
    }
    this.deps.logger.info("game.play: permissions repaired, full reverify scheduled");
    return true;
  }
  async makeCacheSubfolders(cacheRoot, connectInfo) {
    try {
      await mkdir(join(cacheRoot, connectInfo.serverHash), { recursive: true });
      await mkdir(join(cacheRoot, connectInfo.sharedHash), { recursive: true });
      return null;
    } catch (err) {
      return {
        code: fsErrorCode(err),
        message: err instanceof Error ? err.message : String(err)
      };
    }
  }
  fail(serverId, reason, message) {
    this.deps.logger.warn("game launch failed", { serverId, reason, message });
    this.transition({ kind: "failed", serverId, reason, message });
    if (this.deps.onExited) {
      try {
        this.deps.onExited();
      } catch (err) {
        this.deps.logger.warn("onExited (fail path) hook threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
  /**
   * Запускает один ран DownloadService и отдаёт его terminal-результат.
   * Используется обеими манифест-фазами — клиентские файлы (`downloading`)
   * и серверные ресурсы (`serverFiles`): форма одна, различаются manifest
   * + destRoot.
   *
   * Ждём именно `completion` конкретного рана, а не глобальный onComplete:
   * раньше подписка до start() могла съесть terminal-событие ЧУЖОГО рана —
   * наш start() вытесняет, например, фоновую установку мода, её
   * 'cancelled' прилетал первым, play() трактовал его как отмену юзера и
   * тихо уходил в idle, пока реальная закачка продолжала жить «безголовой».
   */
  async runManifestDownload(manifest, destRoot, serverId, urlSigner) {
    const handle = await this.deps.downloads.start({
      manifest,
      destRoot,
      ...urlSigner !== void 0 ? { urlSigner } : {}
    });
    const completion = await handle.completion;
    if (this.deps.downloads.lastRunHadErrors()) {
      this.deps.prefs.set(NEED_RESOURCE_CHECK_PENDING_KEY, serverId);
      this.deps.logger.info("game.play: download errors → armed needResourceCheck self-heal", {
        scope: serverId
      });
    }
    return completion;
  }
  /**
   * Пишет `<multiplayerPath>/majestic.json` — его читает
   * `majestic-client.dll` на инжекте. Старый лаунчер делает это в
   * `utils/patchMpFile.js:25-75`; зеркалим ту же форму (DLL — чёрный ящик,
   * ключи JSON — её wire-контракт):
   *
   *   ```json
   *   {
   *     "gtapath": "<абсолютный путь к папке GTA>",
   *     "cachePath": "<gameFolder>/cache",
   *     "name": "<ник игрока из auth>",
   *     "lang": "ru",
   *     "debug": false
   *   }
   *   ```
   *
   * `cachePath` ОБЯЗАН указывать на `<gameFolder>/cache` (напр.
   * `D:/Games/MAJESTIC_GTA/cache`), НЕ на `<multiplayerPath>/cache`.
   * client.dll использует `cachePath` как корень для поиска ресурсов;
   * другой путь = перекачка 40 ГБ ресурсов при каждом апгрейде и чистая
   * перекачка у всех, кто уже имеет данные от старого лаунчера (см.
   * root-cause v12.22 и CLAUDE.md §13).
   *
   * Семантика merge: если файл уже есть (прошлый ран писал, DLL могла
   * дописать свои ключи), сохраняем чужие ключи и накатываем поверх свои
   * launch-time значения. Зеркало оригового `{ ...jsonConfig, ...MP_CONFIG }`.
   */
  async writeMajesticConfig(multiplayerPath, gtaPath, gameFolder, debug) {
    const configPath = join(multiplayerPath, CONFIG_FILE_NAME);
    const cachePath = cacheRootFor(gameFolder);
    await mkdir(cachePath, { recursive: true });
    const snapshot = this.deps.auth.getSnapshot();
    const nickname = snapshot.state === "signed-in" && snapshot.user ? snapshot.user.nickname : "MajesticPlayer";
    const launchValues = {
      gtapath: gtaPath,
      cachePath,
      name: nickname,
      // Язык UI юзера — внутриигровой клиент совпадает с лаунчером.
      lang: this.deps.prefs.get("settings.locale", "ru"),
      // Дев «Включить отладку (debug)» (alpha/beta; false на проде).
      debug
    };
    let merged = { ...launchValues };
    try {
      const existing = await readFile(configPath, "utf8");
      const parsed = JSON.parse(existing);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        merged = { ...parsed, ...launchValues };
      }
    } catch {
    }
    await writeFile(configPath, JSON.stringify(merged, null, 2), "utf8");
    this.deps.logger.info("game.play: wrote majestic.json", {
      configPath,
      nickname
    });
  }
  transition(next) {
    this.state = next;
    for (const listener of this.listeners) {
      try {
        listener(next);
      } catch (err) {
        this.deps.logger.error("game state listener threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
}

function describeAclBreaks(broken) {
  if (broken.length === 0) return "elevation declined or failed";
  return broken.map((b) => `${b.kind} ${b.path}: ${b.code}`).join("; ");
}
