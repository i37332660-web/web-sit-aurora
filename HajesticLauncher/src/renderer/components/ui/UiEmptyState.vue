<script setup>
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  text: {},
  icon: { default: "warning" }
});
</script>

<template>
  <div class="ui-empty-state">
    <div class="ui-empty-state__panel">
      <UiIcon :name="icon" class="ui-empty-state__icon" />
      <span class="ui-empty-state__text">{{ text }}</span>
    </div>
  </div>
</template>

<style scoped>
.ui-empty-state  {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
}

.ui-empty-state__panel  {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: clamp(280px, 100% - 30px, 392px);
  padding: 24px 30px;
  border: 1px solid var(--white-100);
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(var(--accent-color-rgb), 0.08) 0%, transparent 70%), var(--bg-secondary-color);
}

.ui-empty-state__icon  {
  width: 16px;
  height: 16px;
  flex: 0 0 auto;
}

.ui-empty-state__icon :deep(svg)  {
  fill: var(--white-500);
}

.ui-empty-state__text  {
  font-size: 14px;
  font-weight: 600;
  line-height: 24px;
  color: #fff;
  text-transform: uppercase;
}
</style>
