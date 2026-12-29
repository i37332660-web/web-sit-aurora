import { exec } from "node:child_process";
import { promisify } from "node:util";

const execAsync$2 = promisify(exec);

const GAME_PROCESS_NAMES = [
  // Rockstar Games Launcher (RGL) — современные имена процессов. Смоук
  // v12.20 показал, что зомби со стейтом «игра уже запущена» был именно
  // RGL, а список старого лаунчера (только `Launcher.exe`) ребрендовый
  // экзешник не покрывал. Бьём всё семейство для надёжности.
  "Rockstar Games Launcher.exe",
  "RockstarService.exe",
  "RockstarSteamHelper.exe",
  "RockstarErrorHandler.exe",
  "SocialClubHelper.exe",
  // Легаси / запасные имена — оставлены из списка старого лаунчера. Часть —
  // Steam-специфичные хелперы, часть — бутстрапперы RGL на отдельных
  // билдах Windows. Проба дешёвая, даже если их нет.
  "PlayGTAV.exe",
  "GTAVLauncher.exe",
  "Launcher.exe",
  "LauncherPatcher.exe",
  "Bootstrapper.exe",
  // Сама игра + клиентский процесс alt:V. Если любой из них жив при новой
  // попытке запуска, патчер отказывается инжектить (или крэшится после
  // инжекта с ERR_GAME_CRASHED — смоук v12.19).
  "GTA5.exe",
  "Multiplayer.exe"
];

export async function killGameProcesses(logger) {
  const killed = [];
  await Promise.all(
    GAME_PROCESS_NAMES.map(async (name) => {
      try {
        await execAsync$2(`taskkill /F /IM "${name}"`);
        killed.push(name);
        logger.info("killGameProcesses: killed", { name });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        const code = err.code;
        if (code === 128 || msg.includes("not found") || msg.includes("No matching")) {
          return;
        }
        logger.warn("killGameProcesses: kill failed", { name, error: msg });
      }
    })
  );
  return killed;
}

const execAsync$1 = promisify(exec);

const GAME_EXE$1 = "GTA5.exe";

export async function isGameProcessAlive() {
  try {
    const { stdout } = await execAsync$1(`tasklist /FI "IMAGENAME eq ${GAME_EXE$1}" /NH`);
    return stdout.includes(GAME_EXE$1);
  } catch {
    return false;
  }
}

const execAsync = promisify(exec);

const GAME_EXE = "GTA5.exe";

const GAME_WINDOW_TITLE_MARK = "Grand Theft Auto";

export async function detectGameLaunchStage() {
  try {
    const { stdout } = await execAsync(`tasklist /V /FO CSV /NH /FI "IMAGENAME eq ${GAME_EXE}"`);
    if (!stdout.includes(GAME_EXE)) return "launching";
    if (stdout.includes(GAME_WINDOW_TITLE_MARK)) return "windowReady";
    return "waitingWindow";
  } catch {
    return "launching";
  }
}
