import { join } from "node:path";
import { app, utilityProcess } from "electron";
import { BACKUP_FOLDER_NAME, GTA5_EXE_FILE } from "../game/drm";
import { writeLaunchConfig } from "../game/launchConfig";
import { loadNative } from "./native";

const PATCHER_TIMEOUT_MS = 18e4;

const ANSI_ESCAPE = String.fromCharCode(27);

const BACKUP_PATH_MARKER = "GTA backup file location:";

function readBackupPathLine(line) {
  const markerIndex = line.indexOf(BACKUP_PATH_MARKER);
  if (markerIndex === -1) return null;
  const tail = line.slice(markerIndex + BACKUP_PATH_MARKER.length);
  const escapeIndex = tail.indexOf(ANSI_ESCAPE);
  return (escapeIndex === -1 ? tail : tail.slice(0, escapeIndex)).trim();
}

export class PatcherService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  systemInfoCache = null;
  ssdCache = /* @__PURE__ */ new Map();
  currentWorker = null;
  // Флаг «отмена прилетела до форка воркера». cancel(), пока воркера нет,
  // может только поставить его; patchGame проверяет перед форком. Без него
  // cancel в окне «после конца serverFiles, но до utilityProcess.fork»
  // терялся и игра запускалась несмотря на отмену.
  cancelRequested = false;
  /**
   * Прогнать полный пайплайн патчера в utility-процессе. Резолвится
   * `{ success, error }` в любом случае — аддон отработал, упал штатно,
   * вышел по таймауту или крэшнулся: у вызывающих одна поверхность ошибок.
   *
   * `onProgress` зарезервирован под будущий бинарь с вариантом
   * `patchMultiplayerWithProgress` и TSFN-событиями фаз. Текущий
   * синхронный аддон ничего mid-flight не эмитит, так что колбэк сегодня
   * не вызывается. Параметр оставлен, чтобы `GameService` не пришлось
   * менять при апгрейде бинаря.
   */
  async patchGame(input, onProgress) {
    this.cancelRequested = false;
    const tempDir = app.getPath("temp");
    const launchConfigPath = await writeLaunchConfig(input, tempDir);
    this.deps.logger.info("patcher: launch config written", { launchConfigPath });
    if (this.cancelRequested) {
      this.cancelRequested = false;
      this.deps.logger.info("patcher: cancel requested before fork — aborting launch");
      return { success: false, error: "FORCE_GAME_STOP" };
    }
    if (this.currentWorker !== null) {
      this.deps.logger.warn("patcher: previous worker still alive, killing");
      this.currentWorker.kill();
      this.currentWorker = null;
    }
    const workerPath = join(import.meta.dirname, "patcherWorker.js");
    const expectedBackupPath = join(input.multiplayerPath, BACKUP_FOLDER_NAME, GTA5_EXE_FILE);
    return new Promise((resolve) => {
      const child = utilityProcess.fork(workerPath, [], {
        serviceName: "majestic-patcher",
        // stdout/stderr через pipe, чтобы перехватывать нативный вывод,
        // если аддон что-то печатает в консоль.
        stdio: "pipe"
      });
      this.currentWorker = child;
      let settled = false;
      const finish = (result) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (this.currentWorker === child) this.currentWorker = null;
        try {
          child.kill();
        } catch {
        }
        this.deps.logger.info("patcher: pipeline completed", {
          success: result.success,
          error: result.error
        });
        resolve(result);
      };
      const timer = setTimeout(() => {
        this.deps.logger.warn("patcher: timeout — killing worker", {
          timeoutMs: PATCHER_TIMEOUT_MS
        });
        finish({ success: false, error: "ERR_TIMEOUT" });
      }, PATCHER_TIMEOUT_MS);
      child.on("message", (msg) => {
        if (typeof msg !== "object" || msg === null || typeof msg.success !== "boolean") {
          this.deps.logger.error("patcher: worker sent malformed message", { msg });
          finish({ success: false, error: "ERR_WORKER_BAD_OUTPUT" });
          return;
        }
        const { success, error } = msg;
        finish({ success, error: typeof error === "string" ? error : "" });
      });
      child.on("exit", (code) => {
        if (settled) return;
        this.deps.logger.error("patcher: worker exited without result", { code });
        finish({ success: false, error: "ERR_PATCHER_CRASH" });
      });
      let stdoutTail = "";
      const scanStdout = (chunk) => {
        stdoutTail += chunk;
        const lines = stdoutTail.split("\n");
        stdoutTail = lines.pop() ?? "";
        for (const line of lines) {
          const reported = readBackupPathLine(line);
          if (reported === null) continue;
          if (reported.toLowerCase() === expectedBackupPath.toLowerCase()) continue;
          this.deps.logger.error("patcher: addon reported invalid GTA backup path", {
            reported,
            expected: expectedBackupPath
          });
          finish({ success: false, error: "ERR_PATCHER_BACKUP_PATH" });
          return;
        }
      };
      child.stdout?.on("data", (chunk) => {
        const text = chunk.toString("utf8");
        this.deps.logger.info("[patcher.stdout] " + text.trimEnd());
        scanStdout(text);
      });
      child.stderr?.on("data", (chunk) => {
        this.deps.logger.warn("[patcher.stderr] " + chunk.toString("utf8").trimEnd());
      });
      child.postMessage({ launchConfigPath });
    });
  }
  /**
   * Прервать текущий запуск патчера. Если воркер уже форкнут — убиваем его
   * сразу; promise из `patchGame` резолвится `ERR_PATCHER_CRASH` через
   * `exit`-листенер. Если воркера ещё НЕТ (отмена прилетела в окно между
   * началом `patchGame` и форком, пока пишется launch-config) — взводим
   * флаг, и `patchGame` сам откажется форкать.
   * Дёргается из `GameService.cancel()`, когда юзер отменяет mid-launch.
   */
  cancel() {
    const child = this.currentWorker;
    if (child === null) {
      this.cancelRequested = true;
      this.deps.logger.info("patcher: cancel before worker fork — flag set");
      return;
    }
    this.deps.logger.info("patcher: cancel — killing worker");
    this.currentWorker = null;
    try {
      child.kill();
    } catch {
    }
  }
  /**
   * GPU + CPU + память + SLI. Остаётся in-process: синхронные пробы
   * укладываются в единицы мс — форк utility-процесса не окупается.
   * Кэшируется: значения за время жизни лаунчера не меняются.
   */
  async getSystemInfo() {
    if (this.systemInfoCache !== null) return this.systemInfoCache;
    const native = loadNative();
    if (typeof native["getSystemInfoAsync"] === "function") {
      const fn = native["getSystemInfoAsync"];
      this.systemInfoCache = await fn();
    } else {
      if (typeof native["getCPUInfo"] !== "function" || typeof native["getGPUInfo"] !== "function" || typeof native["getMemoryInfo"] !== "function" || typeof native["doesSliEnabled"] !== "function") {
        throw new Error("majestic-patcher: system-info exports missing");
      }
      const getCpu = native["getCPUInfo"];
      const getGpu = native["getGPUInfo"];
      const getMem = native["getMemoryInfo"];
      const sliFn = native["doesSliEnabled"];
      this.systemInfoCache = {
        gpu: getGpu(),
        cpu: getCpu(),
        memory: getMem(),
        sli: sliFn()
      };
    }
    return this.systemInfoCache;
  }
  /**
   * SSD-проверка через DeviceIoControl. Остаётся in-process — та же логика,
   * что у `getSystemInfo`. Кэш на букву диска: сама проба медленная на
   * спящих дисках, а результат практически не меняется.
   */
  async isFileOnSsd(path) {
    const driveKey = path.slice(0, 2).toUpperCase();
    const cached = this.ssdCache.get(driveKey);
    if (cached !== void 0) return cached;
    const native = loadNative();
    let result;
    if (typeof native["isFileOnSsdAsync"] === "function") {
      const fn = native["isFileOnSsdAsync"];
      result = await fn(path);
    } else {
      if (typeof native["IsFileOnSsd"] !== "function") {
        throw new Error("majestic-patcher: IsFileOnSsd export missing");
      }
      const fn = native["IsFileOnSsd"];
      result = fn(path);
    }
    this.ssdCache.set(driveKey, result);
    return result;
  }
}
