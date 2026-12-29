<script setup>
import { computed } from "vue";

const props = defineProps({
  size: { default: 40 },
  tone: { default: "accent" }
});

const sizeStyle = computed(() => ({
  width: `${String(props.size)}px`,
  height: `${String(props.size)}px`
}));
</script>

<template>
  <span :class="['ui-spinner', { 'ui-spinner--muted': tone === 'muted' }]" :style="sizeStyle" aria-hidden />
</template>

<style scoped>
.ui-spinner  {
  display: inline-block;
  box-sizing: border-box;
  border: 3px solid var(--white-100);
  border-top-color: var(--accent-color);
  border-radius: 50%;
  animation: ui-spinner-rotate-cbc9d8a4 0.8s linear infinite;
}

.ui-spinner--muted  {
  border-color: var(--white-200);
  border-top-color: var(--white-500);
}
</style>
