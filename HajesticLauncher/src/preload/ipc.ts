import { ipcRenderer } from "electron";
import { makeBridgeError } from "../shared/ipc/bridge";
import { isIpcResult } from "../shared/ipc/envelope";
import { IpcErrorCode } from "../shared/ipc/errors";

export async function invokeIpc(channel, payload) {
  const raw = await ipcRenderer.invoke(channel, payload);
  if (!isIpcResult(raw)) {
    throw makeBridgeError(
      IpcErrorCode.InvalidResponse,
      `IPC ${channel}: response did not match Result envelope`,
      void 0
    );
  }
  if (raw.ok) return raw.value;
  throw makeBridgeError(raw.error.code, raw.error.message, raw.error.details);
}

export function subscribeIpc(channel, cb) {
  const listener = (_event, payload) => {
    cb(payload);
  };
  ipcRenderer.on(channel, listener);
  return () => {
    ipcRenderer.off(channel, listener);
  };
}
