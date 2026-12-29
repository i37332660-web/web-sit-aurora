export const TRAILER_VIDEO = "https://www.youtube.com/watch?v=11oXi4yAC88";

export const GLOBAL_VIDEO = "https://www.youtube.com/watch?v=xcBK47_9hVI";

export const VIDEO_GUIDES = {
  majestic: { ru: TRAILER_VIDEO, eu: GLOBAL_VIDEO },
  ro: { ru: TRAILER_VIDEO, eu: TRAILER_VIDEO }
};

export function guideRegion(region) {
  return region === "eu" ? "eu" : "ru";
}

export function videoGuideUrl(project, region) {
  return VIDEO_GUIDES[project ?? "majestic"][guideRegion(region)];
}

export function youtubeThumbnail(watchUrl) {
  const id = extractYouTubeId(watchUrl);
  return id !== null ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : "";
}

export function extractYouTubeId(watchUrl) {
  try {
    const id = new URL(watchUrl).searchParams.get("v");
    return id !== null && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}
