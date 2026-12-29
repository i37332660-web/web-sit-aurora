<script setup>
import { onClickOutside, useToggle } from "@vueuse/core";
import { computed, ref } from "vue";
import ImageComponent from "../media/ImageComponent.vue";
import UiCheckbox from "./UiCheckbox.vue";
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  items: {},
  clearable: { type: Boolean, default: false },
  modelValue: {},
  placeholder: {},
  displayText: {}
});

const emit = defineEmits(["update:modelValue", "toggle", "update:checkbox"]);

const [isOpen, toggle] = useToggle(false);
const dropdownRef = ref(null);
const selectedItem = computed(
  () => props.modelValue == null ? void 0 : props.items[props.modelValue]
);
onClickOutside(dropdownRef, () => {
  toggleDropdown(false);
});
const toggleDropdown = (value = !isOpen.value) => {
  toggle(value);
  emit("toggle", value);
};

</script>

<template>
  <div ref="dropdownRef" :class="['ui-dropdown', { 'is-active': isOpen }]" @click="toggleDropdown()" @keydown.esc="toggleDropdown(false)">
    <button type="button" class="ui-dropdown-head">
      <Transition name="dd-value" mode="out-in">
        <div :key="displayText ?? selectedItem?.text ?? props.placeholder ?? ''" class="head-value">
          <ImageComponent v-if="selectedItem?.image" :key="0" :path="selectedItem.image" :width="22" :height="22" class="prefix-flag" />
          <div v-else-if="$slots['prefixIcon']" :key="1" class="prefix-icon"><slot name="prefixIcon" /></div>
          <span class="selected-text">
            {{ displayText ?? selectedItem?.text ?? props.placeholder }}
          </span>
        </div>
      </Transition>
      <div class="right-side">
        <div v-if="clearable && selectedItem" :key="0" class="clearable" @click.stop="emit('update:modelValue', null)">
          <UiIcon name="close" class="clear-icon" />
        </div>
        <div class="chevron"><UiIcon name="arrow-down" class="chevron-icon" /></div>
      </div>
    </button>
    <Transition name="fade" appear="">
      <div v-if="isOpen" :key="0" class="ui-dropdown-body">
        <template v-for="(item, idx) in items">
        <div v-if="item.checkbox != null" :key="0" :class="['ui-dropdown-item has-checkbox', { selected: idx === props.modelValue }]" @click="emit('update:modelValue', idx)">
          <UiCheckbox :model-value="item.checkbox" text-weight="medium" @update:model-value="(value) => emit('update:checkbox', { item, idx, value })" @click.stop="() => { }">
            {{ item.text }}
          </UiCheckbox>
        </div>
        <button v-else :key="1" type="button" :class="['ui-dropdown-item', { selected: idx === props.modelValue }]" @click="emit('update:modelValue', idx)">
          <ImageComponent v-if="item.image" :key="0" :path="item.image" :width="22" :height="22" class="ui-dropdown-item__flag" />
          <UiIcon v-else-if="item.icon" :key="1" :name="item.icon" class="ui-dropdown-item__icon" />
          <span class="ui-dropdown-item__text">{{ item.text }}</span>
        </button>
        </template>
        <slot name="footer" />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.ui-dropdown  {
  min-width: 300px;
  position: relative;
}

.ui-dropdown:hover .ui-dropdown-head .prefix-icon :deep(svg)  {
  fill: var(--white-700);
}

.ui-dropdown.is-active  {
  z-index: 10;
}

.ui-dropdown.is-active .ui-dropdown-head  {
  background-color: var(--surface-color);
  border-radius: 6px 6px 0 0;
}

.ui-dropdown.is-active .ui-dropdown-head .prefix-icon :deep(svg)  {
  fill: white;
}

.ui-dropdown.is-active .ui-dropdown-head .selected-text  {
  color: white;
}

.ui-dropdown.is-active .ui-dropdown-head .right-side .chevron  {
  transform: rotate(180deg);
  fill: white;
}

.ui-dropdown-head  {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  padding: 14px 15px;
  background-color: var(--bg-secondary-color);
  border: none;
  border-radius: 6px;
  height: 50px;
  font: inherit;
  color: inherit;
  text-align: left;
  transition: background-color ease 0.2s;
  cursor: pointer;
}

.ui-dropdown-head:hover  {
  background-color: var(--surface-color);
}

.ui-dropdown-head .head-value  {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.ui-dropdown-head .prefix-icon  {
  width: 22px;
  height: 22px;
  margin-right: 8px;
}

.ui-dropdown-head .prefix-icon :deep(svg)  {
  fill: var(--white-500);
  transition: fill ease 0.2s;
}

.ui-dropdown-head .prefix-flag  {
  flex-shrink: 0;
  margin-right: 8px;
  border-radius: 5px;
  overflow: hidden;
}

.ui-dropdown-head .selected-text  {
  flex: 1;
  min-width: 0;
  color: var(--white-700);
  font-size: 14px;
  font-weight: 500;
  transition: color ease 0.2s;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-dropdown-head .right-side  {
  margin-left: auto;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
}

.ui-dropdown-head .right-side .clearable  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  cursor: pointer;
}

.ui-dropdown-head .right-side .clearable .clear-icon  {
  width: 16px;
  height: 16px;
  fill: var(--white-500);
  transition: fill ease 0.2s;
}

.ui-dropdown-head .right-side .clearable:hover .clear-icon  {
  fill: var(--white-700);
}

.ui-dropdown-head .right-side .chevron  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  transition: ease 0.2s;
  transition-property: transform, fill;
  fill: var(--white-500);
}

.ui-dropdown-head .right-side .chevron .chevron-icon  {
  width: 100%;
  height: 100%;
}

.ui-dropdown-body  {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  max-height: 200px;
  overflow-y: auto;
  border-radius: 0 0 6px 6px;
  scrollbar-gutter: stable;
}

.ui-dropdown-body::-webkit-scrollbar  {
  width: 6px;
}

.ui-dropdown-body::-webkit-scrollbar-thumb  {
  background: var(--surface-color);
  border-radius: 11px;
}

.ui-dropdown-body::-webkit-scrollbar-track  {
  background: var(--bg-secondary-color);
  border-radius: 11px;
}

.ui-dropdown-body  {
  scrollbar-gutter: auto;
}

.ui-dropdown-body .ui-dropdown-item  {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  background-color: var(--bg-secondary-color);
  border: none;
  border-top: 1px solid var(--white-100);
  cursor: pointer;
  transition: background-color ease 0.2s;
  font: inherit;
  font-weight: 500;
  line-height: 21px;
  color: inherit;
  text-align: left;
}

.ui-dropdown-body .ui-dropdown-item:focus-visible  {
  outline-offset: -2px;
}

.ui-dropdown-body .ui-dropdown-item:not(.has-checkbox)  {
  padding: 14px 15px;
}

.ui-dropdown-body .ui-dropdown-item:not(.has-checkbox).selected  {
  background-color: var(--accent-color);
}

.ui-dropdown-body .ui-dropdown-item:not(.has-checkbox).selected .ui-dropdown-item__icon  {
  fill: white;
}

.ui-dropdown-body .ui-dropdown-item:not(.has-checkbox).selected .ui-dropdown-item__text  {
  color: white;
}

.ui-dropdown-body .ui-dropdown-item.has-checkbox  {
  min-height: 50px;
}

.ui-dropdown-body .ui-dropdown-item.has-checkbox .ui-checkbox  {
  width: 100%;
  min-height: 50px;
  padding: 14px 15px;
  box-sizing: border-box;
}

.ui-dropdown-body .ui-dropdown-item.has-checkbox .ui-checkbox :deep(span)  {
  color: var(--white-700);
}

.ui-dropdown-body .ui-dropdown-item.has-checkbox .ui-checkbox.is-active :deep(span)  {
  color: white;
}

.ui-dropdown-body .ui-dropdown-item:hover  {
  background-color: var(--surface-color);
}

.ui-dropdown-body .ui-dropdown-item__icon  {
  width: 22px;
  height: 22px;
  margin-right: 8px;
  fill: var(--white-500);
}

.ui-dropdown-body .ui-dropdown-item__flag  {
  flex-shrink: 0;
  margin-right: 8px;
  border-radius: 5px;
  overflow: hidden;
}

.ui-dropdown-body .ui-dropdown-item__text  {
  color: var(--white-700);
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
}

.fade-enter-active,
.fade-leave-active  {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to  {
  opacity: 0;
}

.dd-value-enter-active,
.dd-value-leave-active  {
  transition: opacity 0.15s ease;
}

.dd-value-enter-from,
.dd-value-leave-to  {
  opacity: 0;
}
</style>
