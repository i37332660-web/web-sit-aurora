<script setup>
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  icon: {}
});
</script>

<template>
  <button type="button" class="ui-info-block">
    <UiIcon :name="icon" class="slot-icon" />
    <span><slot /></span>
    <UiIcon name="arrow-right" class="arrow-icon" />
  </button>
</template>

<style scoped>
.ui-info-block  {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  background-color: var(--bg-secondary-color);
  border: 1px solid var(--white-100);
  padding: 15px;
  cursor: pointer;
  border-radius: 10px;
  font: inherit;
  color: inherit;
  text-align: left;
  transition: background-color ease 0.2s;
}

.ui-info-block .slot-icon  {
  fill: var(--white-500);
  width: 20px;
  height: 20px;
  margin-right: 15px;
  flex: 0 0 auto;
  transition: fill ease 0.2s;
}

.ui-info-block span  {
  color: var(--white-700);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  flex: 1 1 auto;
  transition: color ease 0.2s;
}

.ui-info-block .arrow-icon  {
  width: 20px;
  height: 20px;
  flex: 0 0 auto;
  margin-left: auto;
  fill: var(--white-500);
  transition: fill ease 0.2s;
}

.ui-info-block:hover  {
  background-color: var(--surface-color);
}

.ui-info-block:hover .slot-icon  {
  fill: var(--accent-color);
}

.ui-info-block:hover .arrow-icon  {
  fill: white;
}
</style>
