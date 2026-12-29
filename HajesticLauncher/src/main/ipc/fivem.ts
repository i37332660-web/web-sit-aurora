import { FiveMContract } from "../../shared/api/fivem";
import { isErr } from "../../shared/core/result";
import { IpcError, IpcErrorCode } from "../../shared/ipc/errors";
import { registerInvoke } from "./bus";

const OWNER_USER_ID = "3690f5c4-90f4-4587-849d-4bd2e98e29b2";

export function registerFiveMHandlers(container, opts = {}) {
  const service = container.resolve("fiveMService");
  const auth = container.resolve("authService");
  registerInvoke(FiveMContract.getStatus, () => service.getStatus(), opts);
  registerInvoke(
    FiveMContract.setServerAddress,
    async ({ address }) => {
      const user = await auth.fetchUser();
      if (isErr(user) || user.value.id !== OWNER_USER_ID) {
        throw new IpcError(IpcErrorCode.Unauthorized, "Изменять адрес сервера может только владелец.");
      }
      return service.setServerAddress(address);
    },
    opts
  );
  registerInvoke(FiveMContract.launch, () => service.launch(), opts);
}
