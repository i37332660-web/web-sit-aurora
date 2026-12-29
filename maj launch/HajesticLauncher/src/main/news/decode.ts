function normalizeNewsTags(raw) {
  if (raw.tags !== void 0) return raw.tags;
  if (raw.tag === void 0 || raw.tag === null) return null;
  return [raw.tag];
}

export function toNewsListItem(raw) {
  return {
    id: raw.id,
    title: raw.title,
    previewUrl: raw.previewUrl,
    liked: raw.liked,
    stats: raw.stats,
    tags: normalizeNewsTags(raw),
    ...raw.publishedAt !== void 0 ? { publishedAt: raw.publishedAt } : {}
  };
}

export function toNewsItem(raw) {
  return {
    id: raw.id,
    project: raw.project,
    region: raw.region,
    title: raw.title,
    content: raw.content,
    bannerUrl: raw.bannerUrl,
    liked: raw.liked,
    stats: raw.stats,
    attachments: raw.attachments,
    publishedAt: raw.publishedAt,
    tags: normalizeNewsTags(raw)
  };
}
