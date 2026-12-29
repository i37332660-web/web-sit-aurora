import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { app } from "electron";

export function makeLauncherIconLoader(channel, logger) {
  let cached = null;
  return async () => {
    if (cached !== null) return cached;
    const file = `${channel}.ico`;
    const candidates = [
      join(process.resourcesPath, "icons", file),
      join(app.getAppPath(), "resources", "icons", file)
    ];
    for (const path of candidates) {
      try {
        const buf = await readFile(path);
        cached = buf.toString("base64");
        return cached;
      } catch {
      }
    }
    logger.debug("launcherIcon: .ico not found, using client default", { channel, candidates });
    cached = "";
    return cached;
  };
}
