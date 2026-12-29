import { useDebounceFn, useEventListener, useIntervalFn } from "@vueuse/core";
import { defineStore } from "pinia";
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../api/index";
import { toSeeds } from "../composables/useNewsCard";
import { useNotificationStore } from "./notifications";

export function sortNewsItems(items, sortBy) {
  const key = (it) => {
    if (sortBy === "viewsDesc") return it.stats.views;
    if (sortBy === "likesDesc") return it.stats.likes;
    const ts = it.publishedAt !== void 0 ? Date.parse(it.publishedAt) : NaN;
    return Number.isNaN(ts) ? 0 : ts;
  };
  return [...items].sort((a, b2) => {
    const diff = key(b2) - key(a);
    return diff !== 0 ? diff : b2.id - a.id;
  });
}

export const MIN_PAGE = 6;

export const MAX_PAGE = 100;

export const useNewsStore = defineStore("news", () => {
  const api = useMainApi();
  const notify = useNotificationStore();
  const { t } = useI18n();
  const items = ref([]);
  const total = ref(0);
  const loading = ref(false);
  const loadingMore = ref(false);
  const error = ref(false);
  const loaded = ref(false);
  const query = ref("");
  const sortBy = ref("dateDesc");
  const tags = ref([]);
  let loadSeq = 0;
  let sectionActive = false;
  const nextOffset = ref(0);
  const exhausted = ref(false);
  const pageSize = ref(12);
  function setPageSize(n2) {
    pageSize.value = Math.min(MAX_PAGE, Math.max(MIN_PAGE, Math.ceil(n2)));
  }
  const hasMore = computed(() => !exhausted.value && nextOffset.value < total.value);
  const displayItems = computed(() => sortNewsItems(items.value, sortBy.value));
  const overrides = ref(/* @__PURE__ */ new Map());
  function seed(rows, overwrite) {
    const next = new Map(overrides.value);
    for (const r of rows) {
      if (overwrite || !next.has(r.id))
        next.set(r.id, { liked: r.liked, likes: r.likes, views: r.views });
    }
    overrides.value = next;
  }
  function setOverride(id, state) {
    overrides.value = new Map(overrides.value).set(id, state);
  }
  function likedOf(id) {
    return overrides.value.get(id)?.liked ?? false;
  }
  function likesOf(id) {
    return overrides.value.get(id)?.likes ?? 0;
  }
  function viewsOf(id) {
    return overrides.value.get(id)?.views;
  }
  function buildQuery(offset, limit) {
    const q3 = { sortBy: sortBy.value, limit, offset };
    const search = query.value.trim();
    if (search.length >= 3) q3.search = search;
    if (tags.value.length > 0) q3.tags = [...tags.value];
    return q3;
  }
  async function loadFirst() {
    const seq = ++loadSeq;
    const limit = pageSize.value;
    loading.value = true;
    error.value = false;
    try {
      const res = await api.news.list(buildQuery(0, limit));
      if (seq !== loadSeq) return;
      items.value = res.items;
      total.value = res.total;
      nextOffset.value = res.items.length;
      exhausted.value = res.items.length < limit;
      seed(toSeeds(res.items), true);
    } catch {
      if (seq !== loadSeq) return;
      items.value = [];
      total.value = 0;
      nextOffset.value = 0;
      exhausted.value = false;
      error.value = true;
    } finally {
      if (seq === loadSeq) loading.value = false;
      loaded.value = true;
    }
  }
  async function loadMore() {
    if (loading.value || loadingMore.value || !hasMore.value) return;
    const seq = loadSeq;
    const limit = pageSize.value;
    loadingMore.value = true;
    try {
      const res = await api.news.list(buildQuery(nextOffset.value, limit));
      if (seq !== loadSeq) return;
      const seen = new Set(items.value.map((it) => it.id));
      const fresh = res.items.filter((it) => !seen.has(it.id));
      items.value = [...items.value, ...fresh];
      total.value = res.total;
      nextOffset.value += res.items.length;
      exhausted.value = res.items.length < limit;
      seed(toSeeds(res.items), false);
    } catch {
    } finally {
      loadingMore.value = false;
    }
  }
  function reset() {
    loadSeq++;
    items.value = [];
    total.value = 0;
    nextOffset.value = 0;
    exhausted.value = false;
    loading.value = false;
    loaded.value = false;
    error.value = false;
  }
  const NEWS_POLL_MS = 6e5;
  const FOCUS_REFRESH_THROTTLE_MS = 5e3;
  let refreshing = false;
  let lastRefreshAt = 0;
  async function refresh() {
    if (refreshing) return;
    refreshing = true;
    lastRefreshAt = Date.now();
    const seq = ++loadSeq;
    try {
      const limit = Math.min(MAX_PAGE, Math.max(pageSize.value, items.value.length));
      const res = await api.news.list(buildQuery(0, limit));
      if (seq !== loadSeq) return;
      items.value = res.items;
      total.value = res.total;
      nextOffset.value = res.items.length;
      exhausted.value = res.items.length < limit;
      seed(toSeeds(res.items), true);
      error.value = false;
    } catch {
    } finally {
      refreshing = false;
    }
  }
  async function tick() {
    if (document.hidden) return;
    await refresh();
  }
  const poll = useIntervalFn(() => void tick(), NEWS_POLL_MS, { immediate: false });
  function enterNewsSection() {
    sectionActive = true;
    poll.resume();
  }
  function leaveNewsSection() {
    sectionActive = false;
    poll.pause();
    reset();
  }
  useEventListener(window, "focus", () => {
    if (!sectionActive) return;
    if (Date.now() - lastRefreshAt < FOCUS_REFRESH_THROTTLE_MS) return;
    void refresh();
  });
  const latestUpdates = ref([]);
  const latestUpdatesExhausted = ref(false);
  let latestSeq = 0;
  async function fetchLatestUpdates(limit) {
    const seq = ++latestSeq;
    const res = await api.news.list({ sortBy: "dateDesc", tags: ["important", "update"], limit });
    if (seq !== latestSeq) return;
    seed(toSeeds(res.items), false);
    latestUpdates.value = res.items;
    latestUpdatesExhausted.value = res.items.length < limit;
  }
  function invalidateLatestUpdates() {
    latestUpdates.value = [];
    latestUpdatesExhausted.value = false;
  }
  async function getPost(id) {
    try {
      const post = await api.news.get(id);
      seed(
        [{ id: post.id, liked: post.liked, likes: post.stats.likes, views: post.stats.views }],
        false
      );
      return post;
    } catch {
      return null;
    }
  }
  async function toggleLike(id) {
    const prev = overrides.value.get(id);
    const nextLiked = !(prev?.liked ?? false);
    const base = prev?.likes ?? 0;
    const views = prev?.views ?? 0;
    setOverride(id, { liked: nextLiked, likes: Math.max(0, base + (nextLiked ? 1 : -1)), views });
    try {
      const res = await api.news.setLike(id, nextLiked);
      setOverride(id, { liked: nextLiked, likes: res.likes, views });
    } catch {
      if (prev !== void 0) setOverride(id, prev);
      notify.error(t("main.news.likeFailed"));
    }
  }
  watch(query, () => void loadFirst());
  const FILTER_RELOAD_DEBOUNCE_MS = 350;
  const debouncedReload = useDebounceFn(() => void loadFirst(), FILTER_RELOAD_DEBOUNCE_MS);
  watch([sortBy, tags], () => {
    loading.value = true;
    void debouncedReload();
  });
  api.project.onChange(() => {
    if (sectionActive) void loadFirst();
    invalidateLatestUpdates();
  });
  api.system.onRegion(() => {
    if (sectionActive) void loadFirst();
    invalidateLatestUpdates();
  });
  return {
    items,
    total,
    loading,
    loadingMore,
    error,
    loaded,
    hasMore,
    displayItems,
    query,
    sortBy,
    tags,
    likedOf,
    likesOf,
    viewsOf,
    loadFirst,
    setPageSize,
    enterNewsSection,
    leaveNewsSection,
    loadMore,
    latestUpdates,
    latestUpdatesExhausted,
    fetchLatestUpdates,
    getPost,
    toggleLike
  };
});
