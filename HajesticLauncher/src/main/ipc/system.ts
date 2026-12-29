import { mkdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { app, BrowserWindow, clipboard, dialog, shell } from "electron";
import { SystemContract } from "../../shared/api/system";
import { IpcError, IpcErrorCode } from "../../shared/ipc/errors";
import { multiplayerRoot } from "../backup/BackupService";
import { CRASH_FOLDER } from "../crash/crashInfo";
import { PROTOCOL_SCHEME } from "../di/buildContainer";
import { MODS_FOLDER, MODS_GRAPHICS_FOLDER, MODS_RESOURCES_FOLDER } from "../mods/ModsService";
import { emitEventToAll, registerInvoke } from "./bus";

const OPEN_EXTERNAL_SCHEMES = ["https:", "mailto:"];

const openExternalSet = new Set(OPEN_EXTERNAL_SCHEMES);

function isAllowedOpenExternalScheme(scheme) {
  return openExternalSet.has(scheme);
}

const DEEP_LINK_SCHEMES = [`${PROTOCOL_SCHEME}:`];

new Set(DEEP_LINK_SCHEMES);

const ENSURE_EXISTS = /* @__PURE__ */ new Set(["graphicsMods"]);

export function registerSystemHandlers(container, opts = {}) {
  registerInvoke(
    SystemContract.openExternal,
    async ({ url }) => {
      let parsed;
      try {
        parsed = new URL(url);
      } catch {
        throw new IpcError(IpcErrorCode.Validation, `Malformed URL: ${url}`);
      }
      if (!isAllowedOpenExternalScheme(parsed.protocol)) {
        throw new IpcError(
          IpcErrorCode.Unauthorized,
          `Protocol "${parsed.protocol}" is not in the openExternal allowlist`
        );
      }
      await shell.openExternal(parsed.toString());
    },
    opts
  );
  registerInvoke(
    SystemContract.copyToClipboard,
    ({ text }) => {
      clipboard.writeText(text);
    },
    opts
  );
  const region = container.resolve("regionService");
  registerInvoke(SystemContract.getRegion, () => region.get(), opts);
  registerInvoke(SystemContract.setRegion, ({ region: next }) => region.set(next), opts);
  region.onChange((current) => {
    emitEventToAll(SystemContract.onRegion, current);
  });
  const gameFolder = container.resolve("gameFolderService");
  registerInvoke(
    SystemContract.openUserFolder,
    async ({ folder }) => {
      const target = resolveAllowedFolder(folder, gameFolder.getGameFolder());
      if (target === null) {
        return false;
      }
      try {
        if (ENSURE_EXISTS.has(folder)) await mkdir(target, { recursive: true });
        const stats = await stat(target);
        if (!stats.isDirectory()) return false;
      } catch {
        return false;
      }
      const err = await shell.openPath(target);
      return err.length === 0;
    },
    opts
  );
  registerInvoke(
    SystemContract.chooseDirectory,
    async (input) => {
      const parent = BrowserWindow.getFocusedWindow();
      const options = {
        properties: ["openDirectory"],
        // Стартуем там, где сказал вызывающий (напр. текущий настроенный
        // путь GTA), а не в дефолте ОС. Неизвестные/исчезнувшие пути не
        // страшны — диалог сам фоллбекает.
        ...input?.defaultPath !== void 0 ? { defaultPath: input.defaultPath } : {}
      };
      const result = await (parent ? dialog.showOpenDialog(parent, options) : dialog.showOpenDialog(options));
      if (result.canceled) return null;
      return result.filePaths[0] ?? null;
    },
    opts
  );
}

function resolveAllowedFolder(folder, gameFolderRoot) {
  switch (folder) {
    case "logs":
      return app.getPath("logs");
    case "multiplayer":
      return multiplayerRoot();
    case "mods":
      return join(multiplayerRoot(), MODS_FOLDER, MODS_RESOURCES_FOLDER);
    case "graphicsMods":
      return join(multiplayerRoot(), MODS_FOLDER, MODS_GRAPHICS_FOLDER);
    case "crashdumps":
      return join(multiplayerRoot(), CRASH_FOLDER);
    case "gameFolder":
      return gameFolderRoot;
  }
}
