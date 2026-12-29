<script setup>
import purify from "dompurify";
import { computed, onBeforeUnmount, ref, watch } from "vue";
import { useLazyMount } from "../../composables/useLazyMount";
import { cachedAsset, cdn } from "../../utils/cdn";
import { createStatedPromise } from "../../utils/statedPromise";

const SVG_CACHE = /* @__PURE__ */ new Map();

async function fetchSvg(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status.toString()}`);
  const raw = await response.text();
  const sanitized = purify.sanitize(raw, {
    USE_PROFILES: { svg: true, svgFilters: true }
  });
  if (!sanitized) return null;
  return sanitized;
}

async function fetchAndCache(url) {
  const existing = SVG_CACHE.get(url);
  if (existing) return existing;
  const pending = createStatedPromise(fetchSvg(url));
  SVG_CACHE.set(url, pending);
  try {
    return await pending;
  } catch (err) {
    SVG_CACHE.delete(url);
    throw err;
  }
}

const props = defineProps({
  path: {},
  scope: { default: "ASSET" },
  eager: { type: Boolean, default: false },
  removeClipPath: { type: Boolean, default: true },
  width: {},
  height: {}
});

const emit = defineEmits(["loaded", "error"]);

const { el, isVisible } = useLazyMount({ eager: props.eager });
const state = /* @__PURE__ */ ref("idle");
const svgMarkup = /* @__PURE__ */ ref(null);
const errorMsg = /* @__PURE__ */ ref("");
let attemptId = 0;
const cdnUrl = computed(() => cachedAsset(cdn(props.scope, props.path)));
const rootStyle = computed(() => ({
  width: typeof props.width === "number" ? `${String(props.width)}px` : props.width,
  height: typeof props.height === "number" ? `${String(props.height)}px` : props.height
}));
async function start() {
  const thisAttempt = ++attemptId;
  state.value = "loading";
  try {
    const markup = await fetchAndCache(cdnUrl.value);
    if (thisAttempt !== attemptId) return;
    svgMarkup.value = markup !== null && props.removeClipPath ? markup.replace(/\s+clip-path="[^"]*"/g, "") : markup;
    state.value = "loaded";
    emit("loaded", props.path);
  } catch (err) {
    if (thisAttempt !== attemptId) return;
    state.value = "error";
    const e = err instanceof Error ? err : new Error(String(err));
    errorMsg.value = e.message;
    emit("error", e);
  }
}
function reload() {
  SVG_CACHE.delete(cdnUrl.value);
  void start();
}
const isPending = computed(() => state.value === "idle" || state.value === "loading");
function onHostClick() {
  if (state.value === "error") reload();
}
watch(
  [isVisible, cdnUrl],
  ([visible]) => {
    if (visible) void start();
  },
  { immediate: true }
);
onBeforeUnmount(() => {
  attemptId++;
});
</script>

<template>
  <div ref="el" :class="['svg-wrap', { 'is-loading': isPending || state === 'error' }]" :style="rootStyle" :title="state === 'error' ? errorMsg : void 0" @click="onHostClick" v-html="state === 'loaded' ? svgMarkup : ''" />
</template>

<style scoped>
.svg-wrap  {
  display: inline-block;
  position: relative;
}

.svg-wrap.is-loading  {
  min-width: 1em;
  min-height: 1em;
  border-radius: 4px;
  overflow: hidden;
  background-color: rgba(255, 255, 255, 0.05);
}

.svg-wrap.is-loading::before  {
  content: "";
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.08) 50%, transparent 100%);
  animation: svg-skeleton-shimmer-6ee2cc3b 1.4s infinite linear;
}
</style>
