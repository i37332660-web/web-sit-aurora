export const VIDEO_EXT_RE = /\.(mp4|webm)(?:[?#]|$)/i;

export function mediaTypeFromUrl(url) {
  return VIDEO_EXT_RE.test(url) ? "video" : "image";
}
