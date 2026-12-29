import { resolveAppIconPath, resolvePreloadPath } from "./paths";

export function mainWindowSpec(env) {
  return {
    width: 1080,
    height: 700,
    minWidth: 1080,
    minHeight: 700,
    // width/height/min* задают именно область веб-контента — без этого
    // frameless resizable-окно на Windows резервирует невидимую resize-рамку,
    // и контент может ужаться на ~14×6px ниже 1080×700.
    useContentSize: true,
    show: false,
    frame: false,
    backgroundColor: "#0a0a0a",
    icon: resolveAppIconPath(env),
    title: "Majestic Launcher",
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      nodeIntegrationInWorker: false,
      webSecurity: true,
      spellcheck: false,
      enableWebSQL: false,
      v8CacheOptions: "code",
      devTools: env.isDevelopment,
      preload: resolvePreloadPath()
    }
  };
}

export function authWindowSpec(env) {
  return {
    width: 1080,
    height: 700,
    minWidth: 1080,
    minHeight: 700,
    // width/height задают именно область веб-контента — без этого frameless
    // resizable-окно на Windows резервирует невидимую resize-рамку, и контент
    // получается на ~14×6px меньше 1080×700.
    useContentSize: true,
    show: false,
    frame: false,
    backgroundColor: "#0a0a0a",
    icon: resolveAppIconPath(env),
    title: "Majestic Launcher · Sign In",
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      nodeIntegrationInWorker: false,
      webSecurity: true,
      spellcheck: false,
      enableWebSQL: false,
      v8CacheOptions: "code",
      devTools: env.isDevelopment,
      preload: resolvePreloadPath()
    }
  };
}

export function updaterWindowSpec(env) {
  return {
    width: 302,
    height: 360,
    minWidth: 302,
    minHeight: 360,
    maxWidth: 302,
    maxHeight: 360,
    center: true,
    show: false,
    frame: false,
    resizable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    backgroundColor: "#161616",
    icon: resolveAppIconPath(env),
    title: "Majestic Launcher",
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      nodeIntegrationInWorker: false,
      webSecurity: true,
      spellcheck: false,
      enableWebSQL: false,
      v8CacheOptions: "code",
      devTools: env.isDevelopment,
      preload: resolvePreloadPath()
    }
  };
}
