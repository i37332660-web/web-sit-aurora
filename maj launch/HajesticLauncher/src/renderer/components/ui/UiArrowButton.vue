<script setup>
import { computed } from "vue";
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  dir: { default: "right" }
});

const iconName = computed(() => `arrow-${props.dir}`);
</script>

<template>
  <button :class="['ui-arrow-button', dir]">
    <UiIcon :name="iconName" class="arrow-icon" />
  </button>
</template>

<style scoped>
.ui-arrow-button  {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  border: 1px solid var(--white-100);
  background-color: var(--bg-primary-color);
  color: var(--white-700);
  transition: ease 0.2s;
  transition-property: color, background-color, border-color, opacity;
}

.ui-arrow-button.top .arrow-icon  {
  transform: translateY(-0.75px);
}

.ui-arrow-button.down .arrow-icon  {
  transform: translateY(0.75px);
}

.ui-arrow-button:disabled  {
  cursor: not-allowed;
  opacity: 0.5;
}

.ui-arrow-button .arrow-icon  {
  fill: currentColor;
  width: 18px;
  height: 18px;
}

.ui-arrow-button:not(:disabled):hover  {
  color: white;
  background-color: #3b3b3b;
}
</style>
