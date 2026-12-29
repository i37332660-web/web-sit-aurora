<script setup>
import UiSkeleton from "./UiSkeleton.vue";

const props = defineProps({
  phantom: { type: Boolean, default: false }
});
</script>

<template>
  <div :class="['ui-history-row-skeleton', { phantom: phantom }]">
    <div class="ui-history-row-skeleton__left">
      <UiSkeleton :width="50" :height="50" circle="" />
      <div class="ui-history-row-skeleton__text">
        <UiSkeleton :width="150" :height="14" :radius="4" />
        <UiSkeleton :width="110" :height="12" :radius="4" />
      </div>
    </div>
    <UiSkeleton :width="120" :height="30" :radius="8" />
  </div>
</template>

<style scoped>
.ui-history-row-skeleton  {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 15px;
  background-color: var(--bg-secondary-color);
  border-radius: 10px;
}

.ui-history-row-skeleton__left  {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.ui-history-row-skeleton__text  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.ui-history-row-skeleton.phantom  {
  background-color: transparent;
  border: 1px solid rgba(255, 255, 255, 0.04);
}

.ui-history-row-skeleton.phantom :deep(.ui-skeleton)  {
  background-color: rgba(255, 255, 255, 0.04);
}

.ui-history-row-skeleton.phantom :deep(.ui-skeleton::after)  {
  display: none;
}
</style>
