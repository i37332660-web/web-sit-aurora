<script setup>
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  icon: {}
});
</script>

<template>
  <button :class="['ui-social', icon]"><UiIcon :name="icon" class="ui-icon" /></button>
</template>

<style scoped>
.ui-social  {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background-color: rgba(var(--social-color), 0.1);
  border: none;
  padding: 6px;
  cursor: pointer;
  color: rgb(var(--social-color));
  transition: background-color ease 0.2s;
}

.ui-social.youtube  {
  --social-color: 237, 29, 36;
}

.ui-social.vk  {
  --social-color: 39, 135, 245;
}

.ui-social.discord  {
  --social-color: 114, 137, 218;
}

.ui-social.telegram  {
  --social-color: 38, 165, 228;
}

.ui-social .ui-icon  {
  width: 100%;
  height: 100%;
  fill: currentColor;
  transition: color ease 0.2s;
}

.ui-social:hover  {
  color: white;
  background-color: rgb(var(--social-color));
}
</style>
