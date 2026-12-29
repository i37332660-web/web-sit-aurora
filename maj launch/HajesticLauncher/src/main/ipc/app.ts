import { app, BrowserWindow } from "electron";
import { AppContract } from "../../shared/api/app";
import { IpcError, IpcErrorCode } from "../../shared/ipc/errors";
import { registerInvoke } from "./bus";

function callerWindow(event) {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) {
    throw new IpcError(IpcErrorCode.NotFound, "Could not resolve caller window from event.sender");
  }
  return win;
}

export function registerAppHandlers(container, opts = {}) {
  const env = container.resolve("env");
  registerInvoke(AppContract.getVersion, () => app.getVersion(), opts);
  registerInvoke(AppContract.getReleaseChannel, () => "alpha", opts);
  registerInvoke(
    AppContract.quit,
    () => {
      app.quit();
    },
    opts
  );
  registerInvoke(
    AppContract.minimize,
    (_input, event) => {
      callerWindow(event).minimize();
    },
    opts
  );
  registerInvoke(
    AppContract.maximize,
    (_input, event) => {
      const win = callerWindow(event);
      if (win.isMaximized()) {
        win.unmaximize();
      } else {
        win.maximize();
      }
      return { maximized: win.isMaximized() };
    },
    opts
  );
  registerInvoke(
    AppContract.isMaximized,
    (_input, event) => callerWindow(event).isMaximized(),
    opts
  );
}
