<script setup>
import { computed, onUnmounted, ref, watch } from "vue";

const THROTTLE_MS = 1e3;

const props = defineProps({
  fraction: {}
});

const isIndeterminate = computed(() => props.fraction == null);
const displayed = ref(null);
let cooling = false;
let pending = null;
let timer = null;
function clearTimer() {
  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }
}
const snapping = ref(false);
let rafId = null;
function snapNextFrame() {
  snapping.value = true;
  if (rafId !== null) cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(() => {
    rafId = requestAnimationFrame(() => {
      snapping.value = false;
      rafId = null;
    });
  });
}
function applyNow(value) {
  const next = Math.max(0, Math.min(1, value));
  if (displayed.value === null || next < displayed.value) snapNextFrame();
  displayed.value = next;
  cooling = true;
  pending = null;
  clearTimer();
  timer = setTimeout(onCooldownEnd, THROTTLE_MS);
}
function onCooldownEnd() {
  timer = null;
  if (pending !== null) {
    applyNow(pending);
  } else {
    cooling = false;
  }
}
watch(
  () => props.fraction,
  (f) => {
    if (f == null) {
      displayed.value = null;
      cooling = false;
      pending = null;
      clearTimer();
      return;
    }
    if (f >= 1 || displayed.value === null || !cooling || f < displayed.value) {
      applyNow(f);
    } else {
      pending = f;
    }
  },
  { immediate: true }
);
onUnmounted(() => {
  clearTimer();
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
});
const fillStyle = computed(() => {
  if (isIndeterminate.value) return void 0;
  const pct = (displayed.value ?? 0) * 100;
  return { width: `${String(pct)}%` };
});
</script>

<template>
  <div :class="['ui-progress', { 'is-indeterminate': isIndeterminate, 'is-snap': snapping }]">
    <div v-if="!isIndeterminate" :key="0" class="ui-progress__filler" />
    <div class="ui-progress__fill" :style="fillStyle" />
  </div>
</template>

<style scoped>
.ui-progress  {
  position: relative;
  width: 100%;
  height: 6px;
  border-radius: 8px;
  background-color: var(--white-100);
  overflow: hidden;
}

.ui-progress__filler  {
  position: absolute;
  inset: 0 auto 0 0;
  width: 50%;
  border-radius: 8px;
  background-color: rgba(var(--accent-color-rgb), 0.15);
  animation: ui-progress-filler-5dac5277 1.5s ease-in-out infinite;
  pointer-events: none;
}

.ui-progress__fill  {
  position: relative;
  height: 100%;
  border-radius: 8px;
  background-color: var(--accent-color);
  transition: width 1.1s linear;
}

.ui-progress.is-indeterminate .ui-progress__fill  {
  position: absolute;
  width: 35%;
  transition: none;
  animation: ui-progress-slide-5dac5277 1.2s ease-in-out infinite;
}

.ui-progress.is-snap .ui-progress__fill  {
  transition: none;
}
</style>
