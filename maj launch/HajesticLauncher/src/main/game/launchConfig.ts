import { mkdir, rename, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

export const MP_FILES_FOLDER_NAME = "Multiplayer";

export const LEGACY_DATA_DIR = "majestic-launcher";

const LAUNCH_CONFIG_NAME = "launch-config.json";

const CLIENT_DLL_NAME = "majestic-client.dll";

const CEF_ENGINE_NAME = "majestic-webengine.exe";

export const CONFIG_FILE_NAME = "majestic.json";

const LIB_FOLDER = "libs";

const CEF_FOLDER = "cef";

export const CRASH_FOLDER = "crashdumps";

export const LOGS_FOLDER = "logs";

export function toPatcherPlatform(platform) {
  switch (platform) {
    case "steam":
      return "steam";
    case "epic":
      return "egs";
    case "rockstar":
      return "rgl";
    case "custom":
      return "custom";
  }
}

function buildLaunchConfig(input) {
  return {
    gtaPath: input.gtaPath,
    // Трансляция на границе — C++-сторона аддона ждёт легаси-коды
    // (`'egs'`, `'rgl'`), а не наши внутренние дружелюбные имена. Без
    // этого маппинга юзеры Epic / Rockstar получают тихий фоллбек
    // «unknown platform» в аддоне.
    gtaPlatform: toPatcherPlatform(input.gtaPlatform),
    serverIp: input.serverIp,
    serverId: input.serverId,
    serverPwd: input.serverPassword,
    serverName: input.serverName,
    multiplayerPath: input.multiplayerPath,
    launcherPath: input.launcherPath,
    clientDllName: CLIENT_DLL_NAME,
    cefEngineName: CEF_ENGINE_NAME,
    configFileName: CONFIG_FILE_NAME,
    libFolder: LIB_FOLDER,
    cefFolder: CEF_FOLDER,
    crashFolder: CRASH_FOLDER,
    logsFolder: LOGS_FOLDER,
    debug: input.debug,
    enableModSupport: input.enableModSupport,
    skipModVersionCheck: input.skipModVersionCheck,
    needResourceCheck: input.needResourceCheck,
    authAccessToken: input.authAccessToken,
    theme: input.theme,
    iconBase64: input.iconBase64
  };
}

export async function writeLaunchConfig(input, tempDir) {
  const config = buildLaunchConfig(input);
  const path = join(tempDir, LAUNCH_CONFIG_NAME);
  await writeFile(path, JSON.stringify(config, null, 2), "utf8");
  return path;
}

export async function ensureDir(filePath) {
  await mkdir(dirname(filePath), { recursive: true });
}

export async function commitAtomic(tmpPath, finalPath) {
  await rename(tmpPath, finalPath);
}

export async function discardTemp(tmpPath) {
  try {
    await rm(tmpPath, { force: true });
  } catch {
  }
}

export function tempPathFor(finalPath) {
  return `${finalPath}.dl.tmp`;
}

export async function fileSizeOrNull(path) {
  try {
    const s = await stat(path);
    return s.isFile() ? s.size : null;
  } catch {
    return null;
  }
}
