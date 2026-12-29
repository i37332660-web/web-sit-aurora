import { rm, stat } from "node:fs/promises";
import { join } from "node:path";
import { app } from "electron";
import { LEGACY_DATA_DIR } from "../game/launchConfig";

const ORPHAN_USERDATA_DIRS = [
  "Majestic Launcher",
  "Majestic Launcher Alpha",
  "Majestic Launcher Beta"
];

const STALE_PROD_FILES = ["settings.json", "settings-staging.json"];

const ORPHAN_NEW_LAUNCHER_FILES = ["hashCache.json"];

const STALE_PROD_DIRS = ["sentry"];

function samePath(a, b) {
  const norm = (p) => p.replace(/[\\/]+$/, "").toLowerCase();
  return norm(a) === norm(b);
}

async function removeIfPresent(target, isDir, logger) {
  try {
    await stat(target);
  } catch {
    return;
  }
  try {
    await rm(target, { recursive: isDir, force: true });
    logger.info("consolidate: removed stale entry", { target });
  } catch (err) {
    logger.warn("consolidate: removal failed", {
      target,
      error: err instanceof Error ? err.message : String(err)
    });
  }
}

export async function consolidateDataFolder(logger) {
  const appData = app.getPath("appData");
  const currentUserData = app.getPath("userData");
  for (const name of ORPHAN_USERDATA_DIRS) {
    const dir = join(appData, name);
    if (samePath(dir, currentUserData)) continue;
    await removeIfPresent(dir, true, logger);
  }
  const root = join(appData, LEGACY_DATA_DIR);
  for (const name of STALE_PROD_FILES) {
    await removeIfPresent(join(root, name), false, logger);
  }
  for (const name of ORPHAN_NEW_LAUNCHER_FILES) {
    await removeIfPresent(join(root, name), false, logger);
  }
  for (const name of STALE_PROD_DIRS) {
    await removeIfPresent(join(root, name), true, logger);
  }
}
