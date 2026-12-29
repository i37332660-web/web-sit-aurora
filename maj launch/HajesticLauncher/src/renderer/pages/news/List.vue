<script setup>
import { refDebounced, watchDebounced } from "@vueuse/core";
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import UiContentCard from "../../components/ui/UiContentCard.vue";
import UiContentCardSkeleton from "../../components/ui/UiContentCardSkeleton.vue";
import UiDropdown from "../../components/ui/UiDropdown.vue";
import UiEmptyState from "../../components/ui/UiEmptyState.vue";
import UiIcon from "../../components/ui/UiIcon.vue";
import UiInput from "../../components/ui/UiInput.vue";
import { useGridFillCount } from "../../composables/useGridFillCount";
import { useNewsCard } from "../../composables/useNewsCard";
import ListSectionHeader from "../../main/components/ListSectionHeader.vue";
import { useNewsStore } from "../../stores/news";

const newsTags = ["important", "update"];

const newsListSortBy = ["dateDesc", "likesDesc", "viewsDesc"];

const { t } = useI18n();
const router = useRouter();
const store = useNewsStore();
const { toCard } = useNewsCard();
const search = ref(store.query);
const debouncedSearch = refDebounced(search, 1500);
watch(debouncedSearch, (v) => {
  store.query = v.trim();
});
const searchPending = computed(() => search.value !== debouncedSearch.value);
const sortItems = computed(
  () => newsListSortBy.map((s) => ({ text: t(`main.news.sort.${s}`) }))
);
const sortIndex = computed(() => newsListSortBy.indexOf(store.sortBy));
function onSort(i) {
  if (i === null) return;
  const s = newsListSortBy[i];
  if (s !== void 0) store.sortBy = s;
}
const filterItems = computed(
  () => newsTags.map((g) => ({ text: t(`main.news.tag.${g}`), checkbox: store.tags.includes(g) }))
);
const filterLabel = computed(
  () => store.tags.length > 0 ? store.tags.map((g) => t(`main.news.tag.${g}`)).join(", ") : void 0
);
function onTag(e) {
  const picked = newsTags[e.idx];
  if (picked === void 0) return;
  store.tags = e.value ? [...store.tags, picked] : store.tags.filter((x) => x !== picked);
}
const cards = computed(() => store.displayItems.map((it) => ({ id: it.id, data: toCard(it) })));
function open(id) {
  void router.push({ name: "news-item", params: { id: id.toString() } });
}
const scrollerRef = ref(null);
const sentinelRef = ref(null);
let observer = null;
const skeletonCount = useGridFillCount(scrollerRef, { minColWidth: 250, rowHeight: 242, gap: 12 });
watch(skeletonCount, (n) => {
  store.setPageSize(n);
});
onMounted(() => {
  store.setPageSize(skeletonCount.value);
  void store.loadFirst();
  store.enterNewsSection();
  if (scrollerRef.value !== null) {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) void store.loadMore();
      },
      // rootMargin: начинаем догрузку чуть раньше, чем sentinel реально виден.
      { root: scrollerRef.value, rootMargin: "200px" }
    );
  }
});
watchDebounced(
  sentinelRef,
  (el) => {
    if (observer === null) return;
    observer.disconnect();
    if (el !== null) observer.observe(el);
  },
  { debounce: 0, immediate: true }
);
onUnmounted(() => {
  store.leaveNewsSection();
  observer?.disconnect();
  observer = null;
});
</script>

<template>
  <div class="news">
    <ListSectionHeader icon="news" :title="t('main.news.title')" :subtitle="t('main.news.desc')">
      <UiInput v-model="search" text-weight="medium" :loading="searchPending" :input-props="{ placeholder: t('main.news.searchPlaceholder') }">
        <template #prefix>
          <UiIcon name="search" />
        </template>
      </UiInput>
      <UiDropdown :model-value="sortIndex" :items="sortItems" @update:model-value="onSort">
        <template #prefixIcon>
          <UiIcon name="stats" />
        </template>
      </UiDropdown>
      <UiDropdown :model-value="null" :items="filterItems" :placeholder="t('main.news.filterDefault')" :display-text="filterLabel" @update:checkbox="onTag">
        <template #prefixIcon>
          <UiIcon name="filter" />
        </template>
      </UiDropdown>
    </ListSectionHeader>
    <div ref="scrollerRef" class="scroller">
      <Transition name="list-fade" mode="out-in">
        <div v-if="store.loading || !store.loaded" :key="'skel'" class="fill">
          <div class="grid">
            <UiContentCardSkeleton v-for="n in skeletonCount" :key="n" size="medium" />
          </div>
        </div>
        <div v-else-if="store.error || store.items.length === 0" :key="'empty'" class="empty">
          <div class="grid">
            <UiContentCardSkeleton v-for="n in skeletonCount" :key="n" size="medium" phantom="" />
          </div>
          <UiEmptyState class="empty__overlay" :text="store.error ? t('main.news.error') : t('main.news.empty')" />
        </div>
        <div v-else :key="'grid'">
          <div class="grid">
            <UiContentCard v-for="card in cards" :key="card.id" :data="card.data" size="medium" @click="open(card.id)" />
          </div>
          <div ref="sentinelRef" class="sentinel" aria-hidden="true" />
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.news  {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

.news .ui-input  {
  flex: 1 1 auto;
}

.news .ui-dropdown  {
  flex: 0 0 210px;
  min-width: 0;
}

.news .scroller  {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 12px 30px 30px;
  mask-image: linear-gradient(180deg, transparent 0, #000 12px, #000 calc(100% - 30px), transparent 100%);
  scrollbar-gutter: stable;
}

.news .scroller::-webkit-scrollbar  {
  width: 2px;
}

.news .scroller::-webkit-scrollbar-thumb  {
  background: var(--surface-color);
  border-radius: 11px;
}

.news .scroller::-webkit-scrollbar-track  {
  background: var(--bg-secondary-color);
  border-radius: 11px;
}

.news .scroller .grid  {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 12px;
}

.news .scroller .grid :deep(.ui-content-card),
.news .scroller .grid :deep(.ui-content-card-skeleton)  {
  width: 100%;
}

.news .scroller .sentinel  {
  height: 1px;
}

.news .scroller .fill,
.news .scroller .empty  {
  height: calc(100% + 30px);
  margin-bottom: -30px;
  overflow: hidden;
}

.news .scroller .empty  {
  position: relative;
}

.news .scroller .empty__overlay  {
  position: absolute;
  inset: 0;
}

.list-fade-enter-active,
.list-fade-leave-active  {
  transition: opacity 180ms ease;
}

.list-fade-enter-from,
.list-fade-leave-to  {
  opacity: 0;
}
</style>
