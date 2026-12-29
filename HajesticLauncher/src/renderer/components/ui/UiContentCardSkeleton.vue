<script setup>
import UiSkeleton from "./UiSkeleton.vue";

const props = defineProps({
  size: { default: "small" },
  phantom: { type: Boolean, default: false }
});
</script>

<template>
  <div :class="['ui-content-card-skeleton', [size, { phantom: phantom }]]">
    <UiSkeleton v-if="!phantom" :key="0" />
  </div>
</template>

<style scoped>
.ui-content-card-skeleton  {
  position: relative;
  height: 242px;
  border: 1px solid var(--white-100);
  border-radius: 10px;
  overflow: hidden;
}

.ui-content-card-skeleton.small  {
  width: 211px;
}

.ui-content-card-skeleton.medium  {
  width: 270px;
}

.ui-content-card-skeleton.phantom  {
  border-color: rgba(255, 255, 255, 0.04);
}
</style>
