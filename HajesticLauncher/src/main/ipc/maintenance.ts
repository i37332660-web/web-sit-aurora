import { MaintenanceContract } from "../../shared/api/maintenance";
import { registerInvoke } from "./bus";

export function registerMaintenanceHandlers(container, opts = {}) {
  const maintenance = container.resolve("maintenanceService");
  registerInvoke(MaintenanceContract.clearCache, () => maintenance.clearCache(), opts);
  registerInvoke(MaintenanceContract.clearAssetCache, () => maintenance.clearAssetCache(), opts);
  registerInvoke(MaintenanceContract.fixPermissions, () => maintenance.fixPermissions(), opts);
  registerInvoke(MaintenanceContract.forceReverify, () => maintenance.forceReverify(), opts);
}
