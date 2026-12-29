export const NEWS_ENDPOINTS = {
  list: "news",
  get: (id) => `news/${id.toString()}`,
  /** Один роут на POST (поставить лайк) и DELETE (снять). */
  likes: (id) => `news/${id.toString()}/likes`
};
