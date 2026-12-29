import { MasterlistContract } from "../../shared/api/masterlist";
import { IpcError, IpcErrorCode } from "../../shared/ipc/errors";
import { emitEventToAll, registerInvoke } from "./bus";

export function registerMasterlistHandlers(container, opts = {}) {
  const masterlist = container.resolve("masterlistService");
  registerInvoke(MasterlistContract.getSnapshot, () => masterlist.getSnapshot(), opts);
  registerInvoke(
    MasterlistContract.refresh,
    async () => {
      const result = await masterlist.refresh();
      if (!result.ok) {
        throw new IpcError(IpcErrorCode.Internal, result.error.message, {
          apiError: result.error
        });
      }
      return result.value;
    },
    opts
  );
  masterlist.onSnapshot((snapshot) => {
    emitEventToAll(MasterlistContract.onSnapshot, snapshot);
  });
}
