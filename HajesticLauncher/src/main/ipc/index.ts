import { registerAppHandlers } from "./app";
import { registerAuthHandlers } from "./auth";
import { registerCrashHandlers } from "./crash";
import { registerDeveloperHandlers } from "./developer";
import { registerDownloadsHandlers } from "./downloads";
import { registerGameHandlers } from "./game";
import { registerGameFolderHandlers } from "./gameFolder";
import { registerGameInstallHandlers } from "./gameInstall";
import { registerMaintenanceHandlers } from "./maintenance";
import { registerMasterlistHandlers } from "./masterlist";
import { registerModsHandlers } from "./mods";
import { registerNewsHandlers } from "./news";
import { registerProjectHandlers } from "./project";
import { registerProtocolHandlers } from "./protocol";
import { registerStorageHandlers } from "./storage";
import { registerSystemHandlers } from "./system";
import { registerUpdaterHandlers } from "./updater";

export function registerAllHandlers(container) {
  const logger = container.resolve("loggerFactory").createLogger("ipc");
  const opts = { logger };
  registerAppHandlers(container, opts);
  registerSystemHandlers(container, opts);
  registerUpdaterHandlers(container, opts);
  registerAuthHandlers(container, opts);
  registerStorageHandlers(container, opts);
  registerProjectHandlers(container, opts);
  registerMasterlistHandlers(container, opts);
  registerNewsHandlers(container, opts);
  registerGameInstallHandlers(container, opts);
  registerDownloadsHandlers(container, opts);
  registerGameHandlers(container, opts);
  registerCrashHandlers(container, opts);
  registerModsHandlers(container, opts);
  registerGameFolderHandlers(container, opts);
  registerMaintenanceHandlers(container, opts);
  registerDeveloperHandlers(container, opts);
  registerProtocolHandlers(container, opts);
}
