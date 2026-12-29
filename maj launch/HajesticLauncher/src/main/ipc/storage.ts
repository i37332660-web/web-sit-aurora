import { StorageContract } from "../../shared/api/storage";
import { registerInvoke } from "./bus";

export function registerStorageHandlers(container, opts = {}) {
  const prefs = container.resolve("prefsStorage");
  registerInvoke(
    StorageContract.getPref,
    ({ key, defaultValue }) => prefs.get(key, defaultValue),
    opts
  );
  registerInvoke(
    StorageContract.setPref,
    ({ key, value }) => {
      prefs.set(key, value);
    },
    opts
  );
  registerInvoke(StorageContract.hasPref, ({ key }) => prefs.has(key), opts);
  registerInvoke(
    StorageContract.deletePref,
    ({ key }) => {
      prefs.delete(key);
    },
    opts
  );
}
