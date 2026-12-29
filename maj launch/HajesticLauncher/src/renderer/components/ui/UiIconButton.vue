<script setup>
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  content: { type: Boolean, default: false },
  blank: { type: Boolean, default: false },
  icon: {}
});
</script>

<template>
  <button :class="[{ content: content || !blank, blank: blank }, 'ui-icon-button']">
    <UiIcon :name="icon" class="ui-icon" />
  </button>
</template>

<style scoped>
/* Slide styles end */
button  {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  transition: ease 0.2s;
  transition-property: background-color, color, border-color;
  border: 1px solid transparent;
  background-color: transparent;
}

button .ui-icon  {
  width: 16px;
  height: 16px;
  fill: currentColor;
}

button:disabled  {
  cursor: not-allowed;
}

button:disabled .ui-icon  {
  opacity: 0.5;
}

button.content  {
  border-color: var(--white-100);
  background-color: var(--bg-secondary-color);
}

button.content:not(:disabled):hover  {
  background-color: var(--accent-color);
}

button.blank  {
  color: var(--white-500);
}

button.blank:not(:disabled):hover  {
  border-color: var(--white-100);
  color: white;
}
</style>
