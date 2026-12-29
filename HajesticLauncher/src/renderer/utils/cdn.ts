/**
 * CDN origin. `VITE_CDN_BASE` lets a local backend (see `server/`) stand in for
 * the production CDN without touching any call site; it defaults to production.
 */
const CDN_BASE = (import.meta.env?.VITE_CDN_BASE ?? "https://cdn.majestic-files.net").replace(/\/+$/, "");

export const CDN_HOSTS = [
  CDN_BASE,
  "https://cdn.majestic-files.net",
  "https://cdn.majestic-files.com",
  "https://cdn-world.majestic-files.net",
  "https://cdn-world.majestic-files.com",
  "https://cdn-eu.majestic-files.net",
  "https://cdn-eu.majestic-files.com"
];

export const CDN_SCOPES = {
  /** Общая статика — иконки, layout-картинки, шрифты. */
  ASSET: { base: () => `${CDN_BASE}/public/master/static`, prefix: "" },
  /** Превью модов, баннеры, скриншоты. */
  MODS: { base: () => `${CDN_BASE}/public/master/static`, prefix: "/mods" },
  /** Обложки новостей и inline-медиа. */
  NEWS: { base: () => `${CDN_BASE}/public/master/static`, prefix: "/news" },
  /** UI-звуки (.ogg). */
  SOUND: { base: () => `${CDN_BASE}/public/master/static`, prefix: "/sounds" },
  /** Пользовательский контент — аватарки, кастомные загрузки. */
  UPLOAD: { base: () => `${CDN_BASE}/public/master/ugc`, prefix: "" }
};

export function cdn(scope, path) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const { base, prefix } = CDN_SCOPES[scope];
  const baseUrl = base().replace(/\/+$/, "");
  const normalisedPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${prefix}${normalisedPath}`;
}

export function isOwnCdn(url) {
  const bases = ["https://cdn.majestic-files.net/public/master/static", "https://cdn.majestic-files.net/public/master/ugc"];
  return bases.some((b) => typeof b === "string" && b.length > 0 && url.startsWith(b));
}

export const CACHEABLE_EXT = /* @__PURE__ */ new Set([
  "svg",
  "webp",
  "png",
  "jpg",
  "jpeg",
  "gif",
  "avif",
  "ico",
  "ogg",
  "mp3",
  "wav",
  "woff",
  "woff2",
  "json"
]);

export function isCacheableCdn(url) {
  const onCdnHost = CDN_HOSTS.some((h2) => url.startsWith(h2 + "/"));
  if (!onCdnHost || url.includes("/ugc/")) return false;
  let ext;
  try {
    ext = new URL(url).pathname.split(".").pop()?.toLowerCase() ?? "";
  } catch {
    return false;
  }
  return CACHEABLE_EXT.has(ext);
}

export function cachedAsset(url) {
  return isCacheableCdn(url) ? `cdn://asset/?u=${encodeURIComponent(url)}` : url;
}

export function proxiedImage(url) {
  if (!/^https?:\/\//i.test(url)) return url;
  if (isCacheableCdn(url)) return `cdn://asset/?u=${encodeURIComponent(url)}`;
  if (isOwnCdn(url)) return url;
  return `media://proxy/?u=${encodeURIComponent(url)}`;
}
