<script setup>
import { computed } from "vue";

const props = defineProps({
  width: {},
  height: {},
  radius: {},
  circle: { type: Boolean }
});

function toCss(value) {
  if (value === void 0) return void 0;
  if (typeof value === "number") return `${String(value)}px`;
  return /^\d+(\.\d+)?$/.test(value) ? `${value}px` : value;
}
const sized = computed(() => props.width !== void 0 || props.height !== void 0);
const style = computed(() => ({
  width: toCss(props.width),
  height: toCss(props.height),
  borderRadius: props.circle ? "50%" : toCss(props.radius)
}));
</script>

<template>
  <span :class="['ui-skeleton', { sized: sized }]" :style="style" aria-hidden="true" />
</template>

<style scoped>
.ui-skeleton  {
  position: absolute;
  inset: 0;
  display: block;
  overflow: hidden;
  border-radius: inherit;
  background-color: rgba(255, 255, 255, 0.05);
}

.ui-skeleton.sized  {
  position: relative;
  inset: auto;
}

.ui-skeleton::after  {
  content: "";
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.08) 50%, transparent 100%);
  animation: ui-skeleton-shimmer-e6895d95 1.6s ease-in-out infinite;
}
</style>
