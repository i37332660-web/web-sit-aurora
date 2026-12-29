import { readdir } from "node:fs/promises";

export const BACKUP_FOLDER_NAME = "backup";

export const GTA5_EXE_FILE = "GTA5.exe";

export const STEAM_DRM_FILE = "steam_api64.dll";

export const STEAM_DRM_EXPECTED_HASH = "6c2ba02f69612492";

export const EPIC_DRM_FILE = "EOSSDK-Win64-Shipping.dll";

export const EPIC_DRM_EXPECTED_HASH = "2746f6089de5cb0e";

export const MANIFEST_SKIP_LIST = ["update.rpf", "update2.rpf"];

const RGL_MARKER_FILE = "GTAVLauncher.exe";

export async function resolveGtaPlatformFromFolder(gtaPath, hint, logger) {
  let names;
  try {
    names = await readdir(gtaPath);
  } catch (err) {
    logger?.warn("resolveGtaPlatform: readdir failed, cannot derive platform", {
      gtaPath,
      error: err instanceof Error ? err.message : String(err)
    });
    return null;
  }
  const present = new Set(names.map((n) => n.toLowerCase()));
  const hasSteam = present.has(STEAM_DRM_FILE.toLowerCase());
  const hasEpic = present.has(EPIC_DRM_FILE.toLowerCase());
  const hasRgl = present.has(RGL_MARKER_FILE.toLowerCase());
  if (hasSteam || hasEpic) {
    if (hint === "steam" && hasSteam) return "steam";
    if (hint === "epic" && hasEpic) return "epic";
    return hasSteam ? "steam" : "epic";
  }
  if (hasRgl) return "rockstar";
  return null;
}
