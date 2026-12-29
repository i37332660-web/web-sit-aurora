<script setup>
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  name: {},
  installed: { type: Boolean },
  selected: { type: Boolean },
  conflict: { type: Boolean }
});
</script>

<template>
  <button type="button" :class="['ui-mod-param-row', { 'is-selected': selected }]">
    <UiIcon v-if="installed" :key="0" name="done" class="state-icon check" />
    <span class="name">{{ name }}</span>
    <UiIcon v-if="conflict" :key="1" name="warning" class="state-icon conflict" />
  </button>
</template>

<style scoped>
.ui-mod-param-row  {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 50px;
  padding: 0 15px;
  border: none;
  border-radius: 8px;
  background-color: var(--bg-secondary-color);
  color: #fff;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.ui-mod-param-row:hover  {
  background-color: var(--surface-color);
}

.ui-mod-param-row.is-selected,
.ui-mod-param-row.is-selected:hover  {
  background-color: var(--accent-color);
}

.ui-mod-param-row .name  {
  flex: 1;
  min-width: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-mod-param-row .state-icon  {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
}

.ui-mod-param-row .check  {
  fill: #59de71;
}

.ui-mod-param-row .conflict  {
  fill: #ff4141;
}

.ui-mod-param-row.is-selected .state-icon  {
  fill: #fff;
}
</style>
