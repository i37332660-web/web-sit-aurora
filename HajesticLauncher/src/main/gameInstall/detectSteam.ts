import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { findAppLibrary, parseLibraryFolders, readSteamInstallPath } from "./steamLibrary";

const GTA_V_STEAM_APP_ID = "271590";

const GTA_V_INSTALL_SUBDIR = join("steamapps", "common", "Grand Theft Auto V");

export async function detectSteamInstall(logger) {
  const steamPath = readSteamInstallPath();
  if (!steamPath) {
    logger.info("steam not detected (no SteamPath in registry)");
    return null;
  }
  const vdfPath = join(steamPath, "steamapps", "libraryfolders.vdf");
  let vdfContent;
  try {
    vdfContent = await readFile(vdfPath, "utf8");
  } catch (err) {
    logger.info("steam libraryfolders.vdf unreadable", {
      vdfPath,
      error: err instanceof Error ? err.message : String(err)
    });
    return null;
  }
  const libraries = parseLibraryFolders(vdfContent);
  if (libraries.length === 0) {
    logger.info("steam libraryfolders.vdf parsed empty", { vdfPath });
    return null;
  }
  const lib = findAppLibrary(libraries, GTA_V_STEAM_APP_ID);
  if (!lib) {
    logger.info("GTA V not installed under any Steam library", {
      libraryCount: libraries.length
    });
    return null;
  }
  const installPath = join(lib.path, GTA_V_INSTALL_SUBDIR);
  return { source: "steam", path: installPath };
}
