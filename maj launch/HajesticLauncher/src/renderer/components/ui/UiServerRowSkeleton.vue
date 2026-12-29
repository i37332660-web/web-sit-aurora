<script setup>
import UiSkeleton from "./UiSkeleton.vue";

const props = defineProps({
  phantom: { type: Boolean, default: false }
});
</script>

<template>
  <div :class="['ui-server-row-skeleton', { phantom: phantom }]">
    <UiSkeleton v-if="!phantom" :key="0" />
  </div>
</template>

<style scoped>
.ui-server-row-skeleton  {
  position: relative;
  width: 100%;
  height: 45px;
  border: 1px solid var(--white-100);
  border-radius: 6px;
  overflow: hidden;
}

.ui-server-row-skeleton.phantom  {
  border-color: rgba(255, 255, 255, 0.04);
}
</style>
