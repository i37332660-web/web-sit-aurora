import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAIN_DIR = dirname(fileURLToPath(import.meta.url));

export function rendererRootDir() {
  return join(MAIN_DIR, "../renderer");
}

export function resolveRendererTarget(env, role, localOrigin) {
  if (env.rendererDevServerUrl) {
    return { kind: "url", url: `${env.rendererDevServerUrl}/${role}/index.html` };
  }
  if (localOrigin) {
    return { kind: "url", url: `${localOrigin}/${role}/index.html` };
  }
  return { kind: "file", path: join(MAIN_DIR, `../renderer/${role}/index.html`) };
}

export function resolvePreloadPath(_role) {
  return join(MAIN_DIR, `../preload/index.cjs`);
}

export function resolveAppIconPath(env) {
  return env.isPackaged ? join(process.resourcesPath, "icon.ico") : join(MAIN_DIR, `../../resources/icons/${env.releaseChannel}.ico`);
}
