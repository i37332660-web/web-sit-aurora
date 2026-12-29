import { net, protocol } from "electron";
import { mirrorUrl } from "../../shared/env/cdn";

export const MEDIA_SCHEME = "media";

export function installMediaProxy(deps) {
  protocol.handle(MEDIA_SCHEME, async (request) => {
    const target = new URL(request.url).searchParams.get("u");
    if (target === null || target === "") {
      return new Response('missing "u" param', { status: 400 });
    }
    let upstream;
    try {
      upstream = new URL(target);
    } catch {
      return new Response("invalid url", { status: 400 });
    }
    if (upstream.protocol !== "https:" && upstream.protocol !== "http:") {
      return new Response("forbidden scheme", { status: 400 });
    }
    const range = request.headers.get("range");
    const headers = { "User-Agent": "MajesticPublicAgent" };
    if (range !== null) headers["Range"] = range;
    const primary = await tryFetch(upstream.href, headers, deps.logger);
    if (primary?.ok === true) return primary;
    const mirror = mirrorUrl(upstream.href);
    const fallback = mirror !== null ? await tryFetch(mirror, headers, deps.logger) : null;
    if (fallback?.ok === true) return fallback;
    return fallback ?? primary ?? new Response(null, { status: 502 });
  });
}

async function tryFetch(url, headers, logger) {
  try {
    return await net.fetch(url, { method: "GET", headers });
  } catch (err) {
    logger.warn("media-proxy: upstream fetch failed", {
      url,
      error: err instanceof Error ? err.message : String(err)
    });
    return null;
  }
}
