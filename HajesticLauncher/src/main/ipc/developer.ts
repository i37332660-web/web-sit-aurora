import { DeveloperContract } from "../../shared/api/developer";
import { registerInvoke } from "./bus";

export function registerDeveloperHandlers(container, opts = {}) {
  const developer = container.resolve("developerService");
  registerInvoke(DeveloperContract.getFlags, () => developer.getAll(), opts);
  registerInvoke(DeveloperContract.setFlag, ({ key, value }) => developer.setFlag(key, value), opts);
}
