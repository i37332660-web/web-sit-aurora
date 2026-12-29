import { normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { shell } from "electron";
import { rendererRootDir } from "./paths";

const ALLOWED_EXTERNAL_PROTOCOLS = /* @__PURE__ */ new Set(["https:", "mailto:"]);

function isUnderRendererRoot(target) {
  let filePath;
  try {
    filePath = normalize(fileURLToPath(target)).toLowerCase();
  } catch {
    return false;
  }
  const root = normalize(rendererRootDir()).toLowerCase();
  return filePath === root || filePath.startsWith(root + sep);
}

export function applySecurityHardening(win, env, localOrigin) {
  const allowedOrigins = /* @__PURE__ */ new Set();
  if (env.rendererDevServerUrl) {
    try {
      allowedOrigins.add(new URL(env.rendererDevServerUrl).origin);
    } catch {
    }
  }
  if (localOrigin) {
    try {
      allowedOrigins.add(new URL(localOrigin).origin);
    } catch {
    }
  }
  win.webContents.on("will-navigate", (event, navUrl) => {
    let target;
    try {
      target = new URL(navUrl);
    } catch {
      event.preventDefault();
      return;
    }
    if (target.protocol === "file:") {
      if (!isUnderRendererRoot(target)) {
        event.preventDefault();
      }
      return;
    }
    if (!allowedOrigins.has(target.origin)) {
      event.preventDefault();
    }
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const target = new URL(url);
      if (ALLOWED_EXTERNAL_PROTOCOLS.has(target.protocol)) {
        void shell.openExternal(url);
      }
    } catch {
    }
    return { action: "deny" };
  });
  win.webContents.on("will-attach-webview", (event) => {
    event.preventDefault();
  });
  const wc = win.webContents;
  wc.on("zoom-changed", () => {
    wc.setZoomLevel(0);
  });
  wc.on("did-finish-load", () => {
    wc.setZoomFactor(1);
    void wc.setVisualZoomLevelLimits(1, 1);
  });
}
