import { dirname, join, normalize, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { app, net, protocol } from "electron";
import { CDN_CACHE_SCHEME } from "../assets/assetCache";
import { MEDIA_SCHEME } from "./mediaProxy";

const ASSET_SCHEME = "app";

const MAIN_DIR = dirname(fileURLToPath(import.meta.url));

export function registerPrivilegedSchemes() {
  protocol.registerSchemesAsPrivileged([
    { scheme: ASSET_SCHEME, privileges: { standard: true, secure: true, supportFetchAPI: true } },
    // `stream` нужен `<video>`/`<audio>` для range-запросов/seek через эту схему.
    // Видео новостей — YouTube (открываем во внешнем браузере, не эмбедим), но флаг
    // держим под прямые видеофайлы `<video src="media://...">`: превью модов и
    // гипотетические файловые аттачи новостей. `<img>` стриминг не нужен.
    {
      scheme: MEDIA_SCHEME,
      privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true }
    },
    // `corsEnabled` — иконки (SVG) и звуки тянутся cross-origin `fetch`'ем
    // (рендерер на localhost/dev → origin `cdn://`); хендлер отвечает ACAO.
    {
      scheme: CDN_CACHE_SCHEME,
      privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true }
    }
  ]);
}

export function installAssetProtocol() {
  const base = normalize(
    app.isPackaged ? join(MAIN_DIR, "../renderer") : join(process.cwd(), "src/renderer/public")
  );
  protocol.handle(ASSET_SCHEME, (request) => {
    const { pathname } = new URL(request.url);
    const resolved = normalize(join(base, decodeURIComponent(pathname)));
    if (!resolved.startsWith(base + sep) && resolved !== base) {
      return new Response("Forbidden", { status: 403 });
    }
    return net.fetch(pathToFileURL(resolved).href);
  });
}
