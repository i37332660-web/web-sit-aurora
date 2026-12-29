<script setup>
import { unrefElement, useScroll } from "@vueuse/core";
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { RecycleScroller as Se } from "vue-virtual-scroller";
import UiEmptyState from "../../../components/ui/UiEmptyState.vue";
import UiHistoryRow from "../../../components/ui/UiHistoryRow.vue";
import UiHistoryRowSkeleton from "../../../components/ui/UiHistoryRowSkeleton.vue";
import UiSpinner from "../../../components/ui/UiSpinner.vue";
import { useGridFillCount } from "../../../composables/useGridFillCount";
import { useProfileStore } from "../../../stores/profile";
import { formatDateTime } from "../../../utils/format";

const { t, locale } = useI18n();
const profile = useProfileStore();
const ITEM_SIZE = computed(
  () => profile.history.some((h2) => Boolean(h2.hwid) || Boolean(h2.socialClub)) ? 135 : 95
);
const rootRef = ref(null);
const skeletonCount = useGridFillCount(rootRef, { minColWidth: 9999, rowHeight: 95, gap: 10 });
const dateTime = (iso) => formatDateTime(iso, locale.value);
const revealedIds = ref(/* @__PURE__ */ new Set());
function toggleReveal(id) {
  if (revealedIds.value.has(id)) revealedIds.value.delete(id);
  else revealedIds.value.add(id);
}
function itemLocation(item) {
  return [item.city, item.country].filter(Boolean).join(", ") || t("profile.history.unknownLocation");
}
async function loadMore() {
  if (profile.historyLoading || profile.historyDone) return;
  await profile.loadHistoryPage();
}
const scrollerRef = ref(null);
const { arrivedState } = useScroll(() => unrefElement(scrollerRef), {
  offset: { bottom: 300 }
});
watch(
  () => arrivedState.bottom,
  (atBottom) => {
    if (atBottom) void loadMore();
  }
);
profile.resetHistory();
void profile.loadHistoryPage();
</script>

<template>
  <div ref="rootRef" class="settings-tab history">
    <p class="history__desc">{{ t("profile.history.description") }}</p>
    <Transition name="history-swap" mode="out-in">
      <div v-if="profile.historyLoading && profile.history.length === 0" :key="'skel'" class="history__panel">
        <div class="history__list">
          <UiHistoryRowSkeleton v-for="n2 in skeletonCount" :key="n2" />
        </div>
      </div>
      <div v-else-if="profile.history.length === 0" :key="'empty'" class="history__panel history__panel--empty">
        <div class="history__list">
          <UiHistoryRowSkeleton v-for="n2 in skeletonCount" :key="n2" phantom="" />
        </div>
        <UiEmptyState class="history__overlay" :text="profile.historyError ? t('profile.history.error') : t('profile.history.empty')" />
      </div>
      <Se v-else ref="scrollerRef" :key="'list'" class="history__scroller" :items="profile.history" :item-size="ITEM_SIZE" key-field="id">
        <template #default="{ item }">
          <UiHistoryRow :location="itemLocation(item)" :datetime="dateTime(item.createdAt)" :ip="item.ip" :hwid="item.hwid" :social-club="item.socialClub" :revealed="revealedIds.has(item.id)" @toggle="toggleReveal(item.id)" />
        </template>
        <template #after>
          <div v-if="profile.historyLoading" :key="0" class="history__more"><UiSpinner /></div>
        </template>
      </Se>
    </Transition>
  </div>
</template>

<style scoped>
.history  {
  position: relative;
  height: 100%;
  min-height: 0;
}

.history__desc  {
  flex: 0 0 auto;
  padding: 44px 20px 0;
  margin: 0;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--white-500);
}

.history__scroller  {
  flex: 1;
  min-height: 0;
  padding: 20px 11px 20px 20px;
  mask-image: linear-gradient(180deg, transparent 0, #000 20px, #000 calc(100% - 20px), transparent 100%);
  scrollbar-gutter: stable;
}

.history__scroller::-webkit-scrollbar  {
  width: 2px;
}

.history__scroller::-webkit-scrollbar-thumb  {
  background: var(--surface-color);
  border-radius: 11px;
}

.history__scroller::-webkit-scrollbar-track  {
  background: var(--bg-secondary-color);
  border-radius: 11px;
}

.history__scroller::-webkit-scrollbar-track  {
  margin: 20px 0;
}

.history__panel  {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  padding: 20px 20px 0;
}

.history__panel--empty  {
  position: relative;
}

.history__overlay  {
  position: absolute;
  inset: 0;
}

.history__list  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.history__more  {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 0;
}

.history-swap-enter-active,
.history-swap-leave-active  {
  transition: opacity 0.3s ease;
}

.history-swap-enter-from,
.history-swap-leave-to  {
  opacity: 0;
}
</style>
