<script setup>
import UiSkeleton from "./UiSkeleton.vue";

const props = defineProps({
  phantom: { type: Boolean, default: false }
});
</script>

<template>
  <div :class="['ui-device-row-skeleton', { phantom: phantom }]">
    <UiSkeleton :width="50" :height="50" circle="" />
    <div class="ui-device-row-skeleton__text">
      <UiSkeleton :width="140" :height="14" :radius="4" />
      <UiSkeleton :width="90" :height="12" :radius="4" />
    </div>
  </div>
</template>

<style scoped>
.ui-device-row-skeleton  {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ui-device-row-skeleton__text  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.ui-device-row-skeleton.phantom :deep(.ui-skeleton)  {
  background-color: rgba(255, 255, 255, 0.04);
}

.ui-device-row-skeleton.phantom :deep(.ui-skeleton::after)  {
  display: none;
}
</style>
