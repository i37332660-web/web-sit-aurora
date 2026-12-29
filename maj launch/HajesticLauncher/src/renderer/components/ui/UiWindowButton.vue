<script setup>
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  icon: {},
  accentColor: { default: "" }
});
</script>

<template>
  <button class="ui-window-button" :style="{ '--hover-color': accentColor }">
    <UiIcon :name="icon" eager="" class="wb-icon" />
  </button>
</template>

<style scoped>
.ui-window-button  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  aspect-ratio: 1/1;
  border: none;
  border-radius: 6px;
  background-color: transparent;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.ui-window-button .wb-icon  {
  fill: var(--white-500);
  width: 20px;
  height: 20px;
}

.ui-window-button:focus-visible  {
  outline-offset: -3px;
}

.ui-window-button:hover  {
  background-color: var(--hover-color, var(--white-100));
}

.ui-window-button:hover .wb-icon  {
  fill: white;
}
</style>
