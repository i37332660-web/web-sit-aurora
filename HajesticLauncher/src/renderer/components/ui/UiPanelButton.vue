<script setup>
import UiTag from "./UiTag.vue";

const props = defineProps({
  role: {},
  tag: {}
});
</script>

<template>
  <button :class="['ui-panel-button', role]">
    <div v-if="$slots['prefix']" :key="0" class="ui-panel-button__prefix"><slot name="prefix" /></div>
    <span class="ui-panel-button__label"><slot /></span>
    <div v-if="$slots['suffix']" :key="1" class="ui-panel-button__suffix"><slot name="suffix" /></div>
    <UiTag v-if="tag" :key="2" size="tiny">{{ tag }}</UiTag>
  </button>
</template>

<style scoped>
.ui-panel-button  {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  color: var(--white-500);
  border: none;
  border-radius: 4px;
  background-color: transparent;
  cursor: pointer;
}

.ui-panel-button:hover  {
  color: var(--white-700);
}

.ui-panel-button:hover.img .ui-panel-button__prefix :deep(img)  {
  opacity: 1;
}

.ui-panel-button.img .ui-panel-button__prefix :deep(img)  {
  width: inherit;
  height: inherit;
}

.ui-panel-button.svg:active .ui-panel-button__prefix :deep(svg)  {
  color: var(--accent-color);
}

.ui-panel-button:active .ui-panel-button__label  {
  color: white;
}

.ui-panel-button:active .ui-panel-button__suffix :deep(svg)  {
  color: white;
}

.ui-panel-button__prefix,
.ui-panel-button__suffix  {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
}

.ui-panel-button__prefix :deep(svg),
.ui-panel-button__suffix :deep(svg)  {
  width: inherit;
  height: inherit;
  fill: currentColor;
  transition: color ease 0.2s;
}

.ui-panel-button__prefix :deep(img),
.ui-panel-button__suffix :deep(img)  {
  width: inherit;
  height: inherit;
  opacity: 0.5;
  transition: opacity ease 0.2s;
}

.ui-panel-button__label  {
  font-size: 14px;
  line-height: 21px;
  font-weight: 500;
  transition: color ease 0.2s;
}
</style>
