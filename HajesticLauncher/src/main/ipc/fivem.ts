import { FiveMContract } from "../../shared/api/fivem";
import { registerInvoke } from "./bus";

export function registerFiveMHandlers(container, opts = {}) {
  const service = container.resolve("fiveMService");
  registerInvoke(FiveMContract.getStatus, () => service.getStatus(), opts);
  registerInvoke(
    FiveMContract.setServerAddress,
    ({ address }) => service.setServerAddress(address),
    opts
  );
  registerInvoke(FiveMContract.launch, () => service.launch(), opts);
}
