import { DeveloperContract } from "../../shared/api/developer";
import { isErr } from "../../shared/core/result";
import { IpcError, IpcErrorCode } from "../../shared/ipc/errors";
import { registerInvoke } from "./bus";

const OWNER_USER_ID = "3690f5c4-90f4-4587-849d-4bd2e98e29b2";

async function assertOwner(auth) {
  const result = await auth.fetchUser();
  if (isErr(result) || result.value.id !== OWNER_USER_ID) {
    throw new IpcError(IpcErrorCode.Unauthorized, "Доступ к настройкам разработчика запрещён.");
  }
}

export function registerDeveloperHandlers(container, opts = {}) {
  const developer = container.resolve("developerService");
  const auth = container.resolve("authService");
  registerInvoke(DeveloperContract.getFlags, async () => {
    await assertOwner(auth);
    return developer.getAll();
  }, opts);
  registerInvoke(DeveloperContract.setFlag, async ({ key, value }) => {
    await assertOwner(auth);
    return developer.setFlag(key, value);
  }, opts);
}
