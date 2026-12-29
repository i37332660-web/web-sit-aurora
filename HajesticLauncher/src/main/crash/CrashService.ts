import { mkdir, readdir, readFile, rename, stat, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { app } from "electron";
import { multiplayerRoot } from "../backup/BackupService";
import { LOGS_FOLDER } from "../game/launchConfig";
import { buildBundleSources, buildCrashBundle } from "./crashBundle";
import { CRASH_DUMP_EXT, CRASH_FOLDER, CRASH_INFO_FILE, CRASH_INFO_PENDING, CRASH_INFO_UNPARSEABLE, LASTNODES_FILE, LATEST_CRASH_LOG, parseCrashInfo } from "./crashInfo";
import { parseSentryDsn, uploadCrash } from "./uploadCrash";

const ALTV_TAIL_LINES = 80;

const ALTV_TAIL_BYTES = 16384;

const OWN_PATCHER_LOG = "patcher.log";

export const NEED_RESOURCE_CHECK_PENDING_KEY = "settings.needResourceCheckPending";

export const LAST_LAUNCHED_SERVER_ID_KEY = "settings.lastLaunchedServerId";

export class CrashService {
  constructor(deps) {
    this.deps = deps;
    if (deps.env.sentryGameDsn !== void 0) {
      const parsed = parseSentryDsn(deps.env.sentryGameDsn);
      if (parsed === null) {
        deps.logger.warn("crashService: game Sentry DSN failed to parse, uploads disabled");
      } else {
        this.dsn = parsed;
      }
    } else {
      deps.logger.info("crashService: no game Sentry DSN configured, uploads disabled");
    }
  }
  deps;
  listeners = /* @__PURE__ */ new Set();
  inFlight = false;
  /** Лениво распарсенный DSN. `null` = «Sentry не настроен, аплоады пропускаем». */
  dsn = null;
  lastReportFile = null;
  onCrashUploaded(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  /**
   * `fresh` — краш только что случился (relaunch с `-crash` или выход из игры
   * этой сессии): рендереру уйдёт `fresh:true` → полноэкранный оверлей.
   * `false` (дефолт) — фоновый бэклог-скан на старте: осиротевший дамп с
   * прошлой сессии, показываем тихий тост, а не пугаем оверлеем.
   */
  async scanAndUpload(opts) {
    if (this.inFlight) {
      this.deps.logger.debug("crashService: scan already in flight, skipping re-entry");
      return { processed: 0, uploaded: 0, skipped: 0, eventIds: [] };
    }
    this.inFlight = true;
    try {
      return await this.scanInternal(opts?.fresh ?? false);
    } finally {
      this.inFlight = false;
    }
  }
  async scanInternal(fresh) {
    const dirs = this.resolveDirs();
    const crashInfoPath = join(dirs.crashFolder, CRASH_INFO_FILE);
    const crashinfoText = await readMaybe(crashInfoPath);
    if (crashinfoText === null) {
      if (fresh) {
        if (await this.safeIsGameAlive()) {
          this.deps.logger.debug("crashService: -crash ping while game is alive — startup ping");
        } else {
          await this.captureAltvTail(dirs);
        }
      } else this.deps.logger.debug("crashService: no crashinfo.log, nothing to upload");
      return { processed: 0, uploaded: 0, skipped: 0, eventIds: [] };
    }
    const info = parseCrashInfo(crashinfoText);
    if (info === null) {
      await this.renameQuiet(crashInfoPath, join(dirs.crashFolder, CRASH_INFO_UNPARSEABLE));
      this.deps.logger.warn("crashService: crashinfo.log unparseable → archived as .unparseable");
      return { processed: 1, uploaded: 0, skipped: 1, eventIds: [] };
    }
    const lastServerId = this.deps.prefs.get(LAST_LAUNCHED_SERVER_ID_KEY, "");
    const healScope = lastServerId.length > 0 ? lastServerId : "*";
    this.deps.prefs.set(NEED_RESOURCE_CHECK_PENDING_KEY, healScope);
    this.deps.logger.info("crashService: crash detected → armed needResourceCheck self-heal", {
      internalError: info.internalError ?? "",
      scope: healScope
    });
    const foundDump = await findLatestMinidump(dirs.crashFolder);
    const baseName = await this.buildCrashBaseName(info);
    const bundlePath = join(dirs.crashFolder, `${baseName}.zip`);
    const minidumpPath = foundDump === null ? null : await this.renameDump(foundDump, join(dirs.crashFolder, `${baseName}.dmp`));
    let eventId = "unknown";
    let uploaded = 0;
    let uploadFailed = false;
    if (minidumpPath !== null) {
      await this.buildLocalBundle(minidumpPath, bundlePath, info, dirs);
      this.lastReportFile = minidumpPath;
      if (this.dsn !== null) {
        const result = await this.uploadBundle(minidumpPath, bundlePath, info);
        if (result.ok) {
          eventId = result.eventId;
          uploaded = 1;
        } else {
          uploadFailed = true;
          this.deps.logger.warn("crashService: upload failed, keeping payload for retry", {
            error: result.error
          });
        }
      } else {
        this.deps.logger.info(
          "crashService: dump bundled, no Sentry — showing window, kept on disk",
          { bundlePath }
        );
      }
    } else {
      this.deps.logger.warn(
        "crashService: crashinfo.log present but no .dmp — showing window without report bundle"
      );
    }
    await this.consumeTrigger(dirs, crashInfoPath, eventId, uploadFailed);
    this.emit({
      eventId,
      crashedModule: info.crashedModule,
      serverName: info.lastHostName ?? "",
      crashOffset: formatCrashOffset(info.crashOffset),
      fresh
    });
    return {
      processed: 1,
      uploaded,
      skipped: uploaded === 1 ? 0 : 1,
      eventIds: uploaded === 1 ? [eventId] : []
    };
  }
  async consumeTrigger(dirs, crashInfoPath, eventId, uploadFailed) {
    const lastnodesPath = join(dirs.crashFolder, LASTNODES_FILE);
    if (uploadFailed) {
      await this.renameQuiet(crashInfoPath, join(dirs.crashFolder, CRASH_INFO_PENDING));
    } else {
      await Promise.all([this.removeQuiet(crashInfoPath), this.removeQuiet(lastnodesPath)]);
    }
    try {
      await mkdir(dirs.logsFolder, { recursive: true });
      await writeFile(join(dirs.logsFolder, LATEST_CRASH_LOG), eventId, "utf8");
    } catch (err) {
      this.deps.logger.warn("crashService: failed writing latest_crashdump.log", {
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }
  async removeQuiet(path) {
    try {
      await unlink(path);
    } catch (err) {
      this.deps.logger.debug("crashService: cleanup unlink failed", {
        path,
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }
  /** Переименовать с деградацией в unlink при сбое — триггер должен быть
   *  потреблён в любом случае, иначе окно всплывёт заново. */
  async renameQuiet(from, to) {
    try {
      await rename(from, to);
    } catch (err) {
      this.deps.logger.debug("crashService: rename failed, unlinking instead", {
        from,
        to,
        error: err instanceof Error ? err.message : String(err)
      });
      await this.removeQuiet(from);
    }
  }
  /**
   * Хвост свежайшего altV-лога в main.log — для handled-крашей без crashinfo.log
   * (игра релонтит с `-crash`, но дампа нет). Иначе причина внутриигрового
   * краша не видна нигде. Токеноподобные строки редактим: launcher-секретов
   * тут не ждём, но лог уходит тестеру.
   */
  async captureAltvTail(dirs) {
    try {
      const latest = await findLatestClientLog(dirs.logsFolder);
      if (latest === null) {
        this.deps.logger.warn("crashService: -crash relaunch, no crashinfo.log and no altV log", {
          logsFolder: dirs.logsFolder
        });
        return;
      }
      const text = await readFile(latest, "utf8");
      const tail = redactSecrets(text.split(/\r?\n/).slice(-ALTV_TAIL_LINES).join("\n")).slice(
        -ALTV_TAIL_BYTES
      );
      this.deps.logger.warn("crashService: -crash без crashinfo.log — хвост altV client.log", {
        file: latest,
        tail
      });
    } catch (err) {
      this.deps.logger.warn("crashService: failed reading altV log tail", {
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }
  /** Пути, на которые ссылается critical-error экран. `reportFile` null,
   * пока в этой сессии лаунчера не обработан краш; тогда хендлер
   * открывает фоллбеком `crashFolder`. */
  getCrashLocations() {
    const dirs = this.resolveDirs();
    return {
      logsFolder: dirs.logsFolder,
      crashFolder: dirs.crashFolder,
      reportFile: this.lastReportFile
    };
  }
  /**
   * Собирает локальный ZIP-бандл (дамп + altV client.log + launcher/patcher.log)
   * БЕЗ аплоада. Ориг делает это всегда — бандл остаётся на диске как «Файл
   * краш-репорта», который открывает оверлей (в т.ч. без Sentry). `true` —
   * бандл собран.
   */
  async buildLocalBundle(minidumpPath, bundlePath, info, dirs) {
    const clientLogPath = await this.resolveClientLog(info, dirs);
    const sources = buildBundleSources({
      minidumpPath,
      ...clientLogPath !== void 0 ? { clientLogPath } : {},
      launcherLogPath: this.resolveLauncherLog(),
      patcherLogPath: this.resolvePatcherLog(),
      lastnodesPath: join(dirs.crashFolder, LASTNODES_FILE)
    });
    try {
      await buildCrashBundle(bundlePath, sources, { logger: this.deps.logger });
      return true;
    } catch (err) {
      this.deps.logger.warn("crashService: bundle build failed", {
        error: err instanceof Error ? err.message : String(err)
      });
      return false;
    }
  }
  async buildCrashBaseName(info) {
    let platform;
    if (this.deps.getGtaPlatform !== void 0) {
      try {
        platform = await this.deps.getGtaPlatform();
      } catch (err) {
        this.deps.logger.debug("crashService: platform probe failed", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
    const now = /* @__PURE__ */ new Date();
    const date = [
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      now.getHours(),
      now.getMinutes(),
      now.getSeconds()
    ].join("-");
    return `majestic_${info.altvBranch}_${info.altvVersion}_${platform ?? "undefined"}_0x${info.crashOffset}_${date}`;
  }
  async renameDump(from, to) {
    try {
      await rename(from, to);
      return to;
    } catch (err) {
      this.deps.logger.warn("crashService: dump rename failed, keeping original name", {
        from,
        error: err instanceof Error ? err.message : String(err)
      });
      return from;
    }
  }
  async resolveClientLog(info, dirs) {
    if (info.clientLogPath.length > 0) {
      const fromCrashinfo = join(dirs.logsFolder, info.clientLogPath);
      try {
        await stat(fromCrashinfo);
        return fromCrashinfo;
      } catch {
        this.deps.logger.warn("crashService: client.log from crashinfo missing, using latest", {
          path: fromCrashinfo
        });
      }
    }
    return await findLatestClientLog(dirs.logsFolder) ?? void 0;
  }
  /** Аплоад уже собранного бандла в Sentry. Зовётся только при `dsn !== null`. */
  async uploadBundle(minidumpPath, bundlePath, info) {
    if (this.dsn === null) return { ok: false, error: "no-dsn" };
    const hardware = await this.safeGetHardware();
    return uploadCrash(
      {
        minidumpPath,
        bundlePath,
        info,
        launcherVersion: app.getVersion(),
        releaseChannel: this.deps.env.releaseChannel,
        ...hardware !== void 0 ? { hardware } : {}
      },
      { logger: this.deps.logger, dsn: this.dsn }
    );
  }
  /** Сбой проверки трактуем как «мертва»: лучше лишний хвост в лог (текущее
   *  поведение), чем молча проглотить реальный краш. */
  async safeIsGameAlive() {
    try {
      return await this.deps.isGameAlive();
    } catch (err) {
      this.deps.logger.debug("crashService: isGameAlive probe failed, assuming dead", {
        error: err instanceof Error ? err.message : String(err)
      });
      return false;
    }
  }
  async safeGetHardware() {
    if (this.deps.getHardwareContext === void 0) return void 0;
    try {
      return await this.deps.getHardwareContext();
    } catch (err) {
      this.deps.logger.debug("crashService: hardware probe failed, omitting context", {
        error: err instanceof Error ? err.message : String(err)
      });
      return void 0;
    }
  }
  emit(event) {
    for (const listener of this.listeners) {
      try {
        listener(event);
      } catch (err) {
        this.deps.logger.warn("crashService: listener threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
  resolveDirs() {
    const mpRoot = multiplayerRoot();
    return {
      multiplayerRoot: mpRoot,
      crashFolder: join(mpRoot, CRASH_FOLDER),
      logsFolder: join(mpRoot, LOGS_FOLDER)
    };
  }
  resolveLauncherLog() {
    return join(app.getPath("logs"), "main.log");
  }
  resolvePatcherLog() {
    return join(multiplayerRoot(), LOGS_FOLDER, "patcher.log");
  }
}

function formatCrashOffset(raw) {
  if (raw.length === 0) return "0x0";
  try {
    return `0x${BigInt(raw).toString(16)}`;
  } catch {
    return raw.startsWith("0x") ? raw : `0x${raw}`;
  }
}

async function readMaybe(path) {
  try {
    return await readFile(path, "utf8");
  } catch (err) {
    if (err !== null && typeof err === "object" && "code" in err && err.code === "ENOENT") {
      return null;
    }
    throw err;
  }
}

async function findLatestMinidump(crashFolder) {
  let entries;
  try {
    entries = await readdir(crashFolder);
  } catch (err) {
    if (err !== null && typeof err === "object" && "code" in err && err.code === "ENOENT") {
      return null;
    }
    throw err;
  }
  const dumps = entries.filter((name) => name.endsWith(CRASH_DUMP_EXT));
  const [first] = dumps;
  if (first === void 0) return null;
  if (dumps.length === 1) return join(crashFolder, first);
  const stats = await Promise.all(
    dumps.map(async (name) => {
      const fullPath = join(crashFolder, name);
      try {
        const s = await stat(fullPath);
        return { fullPath, mtime: s.mtimeMs };
      } catch {
        return { fullPath, mtime: 0 };
      }
    })
  );
  stats.sort((a, b) => b.mtime - a.mtime);
  return stats[0]?.fullPath ?? null;
}

async function findLatestClientLog(logsFolder) {
  let entries;
  try {
    entries = await readdir(logsFolder);
  } catch (err) {
    if (err !== null && typeof err === "object" && "code" in err && err.code === "ENOENT") {
      return null;
    }
    throw err;
  }
  const logs = entries.filter(
    (name) => name.endsWith(".log") && name !== OWN_PATCHER_LOG && name !== LATEST_CRASH_LOG
  );
  if (logs.length === 0) return null;
  const stats = await Promise.all(
    logs.map(async (name) => {
      const fullPath = join(logsFolder, name);
      try {
        const s = await stat(fullPath);
        return { fullPath, mtime: s.mtimeMs };
      } catch {
        return { fullPath, mtime: 0 };
      }
    })
  );
  stats.sort((a, b) => b.mtime - a.mtime);
  return stats[0]?.fullPath ?? null;
}

function redactSecrets(text) {
  return text.replace(/eyJ[A-Za-z0-9._-]{20,}/g, "eyJ***").replace(/Bearer\s+[A-Za-z0-9._-]+/gi, "Bearer ***");
}
