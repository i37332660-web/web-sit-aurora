import { mkdir, stat } from "node:fs/promises";
import { shell } from "electron";
import { CrashContract } from "../../shared/api/crash";
import { emitEventToAll, registerInvoke } from "./bus";

export function registerCrashHandlers(container, opts = {}) {
  const crash = container.resolve("crashService");
  const gameInstall = container.resolve("gameInstallService");
  registerInvoke(
    CrashContract.scanNow,
    async () => {
      const result = await crash.scanAndUpload();
      return {
        processed: result.processed,
        uploaded: result.uploaded,
        skipped: result.skipped,
        eventIds: [...result.eventIds]
      };
    },
    opts
  );
  const openFolder = async (path) => {
    try {
      await mkdir(path, { recursive: true });
    } catch {
      return false;
    }
    const err = await shell.openPath(path);
    return err.length === 0;
  };
  registerInvoke(
    CrashContract.openCrashLocation,
    async ({ target }) => {
      if (target === "gameFolder") {
        const install = gameInstall.get() ?? (await gameInstall.detect())[0];
        if (install === void 0) return false;
        const err = await shell.openPath(install.path);
        return err.length === 0;
      }
      const { logsFolder, crashFolder, reportFile } = crash.getCrashLocations();
      if (target === "logs") return openFolder(logsFolder);
      if (reportFile !== null) {
        try {
          await stat(reportFile);
          const err = await shell.openPath(reportFile);
          if (err.length > 0) shell.showItemInFolder(reportFile);
          return true;
        } catch {
        }
      }
      return openFolder(crashFolder);
    },
    opts
  );
  crash.onCrashUploaded((event) => {
    emitEventToAll(CrashContract.onCrashUploaded, event);
  });
}
