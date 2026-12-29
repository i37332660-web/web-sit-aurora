import { UpdaterContract } from "../../shared/api/updater";
import { emitEventToAll, registerInvoke } from "./bus";

export function registerUpdaterHandlers(container, opts = {}) {
  const updater = container.resolve("autoUpdaterService");
  registerInvoke(UpdaterContract.getState, () => updater.getState(), opts);
  registerInvoke(UpdaterContract.checkNow, () => updater.checkForUpdates(), opts);
  registerInvoke(
    UpdaterContract.startInstall,
    () => {
      updater.startInstall();
    },
    opts
  );
  updater.onStateChange((state) => {
    emitEventToAll(UpdaterContract.onState, state);
  });
}
