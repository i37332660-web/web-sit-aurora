<script setup>
import { useElementSize, useEventListener } from "@vueuse/core";
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useMainApi } from "../../../api/index";
import UiContentCard from "../../../components/ui/UiContentCard.vue";
import UiContentCardSkeleton from "../../../components/ui/UiContentCardSkeleton.vue";
import { useNewsCard } from "../../../composables/useNewsCard";
import { useNewsStore } from "../../../stores/news";

const MIN_COL_W = 180;

const IDEAL_ROW_H = 242;

const GAP = 10;

const MIN_INTERVAL = 5e3;

const SETTLE = 350;

const router = useRouter();
const store = useNewsStore();
const api = useMainApi();
const { toCard } = useNewsCard();
const gridRef = ref(null);
const { width, height } = useElementSize(gridRef);
const cols = computed(
  () => width.value <= 0 ? 1 : Math.max(1, Math.floor((width.value + GAP) / (MIN_COL_W + GAP)))
);
const rows = computed(
  () => height.value <= 0 ? 1 : Math.max(1, Math.round((height.value + GAP) / (IDEAL_ROW_H + GAP)))
);
const fillCount = computed(() => cols.value * rows.value);
const items = computed(() => store.latestUpdates.slice(0, fillCount.value));
const loading = ref(true);
const phase = computed(
  () => loading.value ? "loading" : items.value.length ? "content" : "phantom"
);
let fetchSeq = 0;
let lastFetchAt = 0;
let timer = null;
let stopRegion = null;
function clearTimer() {
  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }
}
async function doFetch() {
  const seq = ++fetchSeq;
  const target = fillCount.value;
  lastFetchAt = Date.now();
  try {
    await store.fetchLatestUpdates(target);
    if (seq !== fetchSeq) return;
    loading.value = false;
  } catch {
    if (seq !== fetchSeq) return;
    loading.value = false;
  }
}
function schedule() {
  clearTimer();
  const wait = Math.max(SETTLE, MIN_INTERVAL - (Date.now() - lastFetchAt));
  timer = setTimeout(() => {
    timer = null;
    void doFetch();
  }, wait);
}
watch(
  fillCount,
  () => {
    if (fillCount.value > store.latestUpdates.length && !store.latestUpdatesExhausted) {
      loading.value = true;
      schedule();
    } else {
      clearTimer();
      loading.value = false;
    }
  },
  { immediate: true }
);
useEventListener(window, "focus", () => {
  if (Date.now() - lastFetchAt >= MIN_INTERVAL) void doFetch();
});
onMounted(() => {
  if (store.latestUpdates.length > 0) void doFetch();
  stopRegion = api.system.onRegion(() => {
    clearTimer();
    loading.value = true;
    void doFetch();
  });
});
onUnmounted(() => {
  clearTimer();
  stopRegion?.();
});
function open(id) {
  void router.push({ name: "news-item", params: { id: String(id) }, query: { from: "home" } });
}
</script>

<template>
  <div ref="gridRef" class="updates">
    <Transition name="updates-fade" mode="out-in">
      <div :key="phase" class="updates__grid" :style="{ gridTemplateRows: `repeat(${rows}, 1fr)` }">
        <UiContentCardSkeleton v-if="loading" v-for="n2 in fillCount" :key="`s-${n2}`" size="medium" />
        <UiContentCard v-else-if="items.length" v-for="it2 in items" :key="it2.id" :data="toCard(it2)" size="medium" @click="open(it2.id)" />
        <UiContentCardSkeleton v-else v-for="n2 in fillCount" :key="`p-${n2}`" size="medium" phantom="" />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.updates  {
  flex: 1 1 0;
  min-height: 0;
}

.updates__grid  {
  height: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 10px;
}

.updates__grid :deep(.ui-content-card),
.updates__grid :deep(.ui-content-card-skeleton)  {
  width: 100%;
  height: 100%;
}

.updates-fade-enter-active,
.updates-fade-leave-active  {
  transition: opacity 180ms ease;
}

.updates-fade-enter-from,
.updates-fade-leave-to  {
  opacity: 0;
}
</style>
