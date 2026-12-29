<script setup>
import { ref } from "vue";
import UiSpinner from "./UiSpinner.vue";

const props = defineProps({
  modelValue: {},
  title: {},
  hint: {},
  disabled: { type: Boolean },
  loading: { type: Boolean },
  error: { type: Boolean },
  inputProps: {},
  textWeight: { default: "regular" }
});

const emit = defineEmits(["update:modelValue"]);

const containerEl = ref(null);
const inputEl = ref(null);
const focus = () => inputEl.value?.focus();
defineExpose({ containerEl, focus });
</script>

<template>
  <label :class="['ui-input', [ { 'ui-input--disabled': disabled, 'ui-input--empty': !modelValue, 'ui-input--error': error }, textWeight ]]">
    <span v-if="title" :key="0" class="ui-input__title">{{ title }}</span>
    <div ref="containerEl" class="ui-input__container">
      <div v-if="$slots['prefix']" :key="0" class="ui-input__prefix"><slot name="prefix" /></div>
      <input ref="inputEl" class="ui-input__field" v-bind="inputProps" :value="modelValue" :disabled="disabled" @input="emit('update:modelValue', $event.target.value)" />
      <span v-if="hint" :key="1" class="ui-input__hint">{{ hint }}</span>
      <Transition name="ui-input-spin">
        <span v-if="loading" :key="0" class="ui-input__spinner">
          <UiSpinner :size="18" tone="muted" />
        </span>
      </Transition>
      <div v-if="$slots['suffix']" :key="2" class="ui-input__suffix"><slot name="suffix" /></div>
    </div>
  </label>
</template>

<style scoped>
.ui-input  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
  cursor: text;
  user-select: none;
}

.ui-input.regular  {
  font-weight: 400;
}

.ui-input.medium  {
  font-weight: 600;
}

.ui-input.bold  {
  font-weight: 700;
}

.ui-input:not(.ui-input--empty) .ui-input__prefix  {
  color: var(--accent-color);
}

.ui-input:not(.ui-input--empty) .ui-input__field  {
  color: white;
}

.ui-input--disabled  {
  cursor: not-allowed;
  opacity: 0.4;
}

.ui-input:hover .ui-input__container  {
  background-color: var(--surface-color);
}

.ui-input--error .ui-input__container  {
  background-color: rgba(231, 24, 42, 0.1);
}

.ui-input:has(.ui-input__field:focus-visible) .ui-input__container  {
  outline: 2px solid var(--accent-color);
  outline-offset: -2px;
}

.ui-input:focus-within .ui-input__container,
.ui-input:active .ui-input__container  {
  background-color: var(--surface-color);
}

.ui-input:focus-within .ui-input__prefix,
.ui-input:active .ui-input__prefix  {
  color: var(--accent-color);
}

.ui-input:focus-within .ui-input__field,
.ui-input:focus-within .ui-input__title,
.ui-input:active .ui-input__field,
.ui-input:active .ui-input__title  {
  color: white;
}

.ui-input__title  {
  font-size: 12px;
  color: var(--white-500);
  transition: color 0.2s ease;
  line-height: 21px;
}

.ui-input__container  {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14.5px 15px;
  background-color: var(--bg-secondary-color);
  border-radius: 8px;
  transition: background-color 0.15s, border-color 0.15s;
}

.ui-input__prefix,
.ui-input__suffix  {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--white-500);
  transition: color 0.2s ease;
}

.ui-input__prefix :deep(svg),
.ui-input__suffix :deep(svg)  {
  fill: currentColor;
}

.ui-input__suffix  {
  margin-left: 2px;
}

.ui-input__spinner  {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
}

.ui-input__field  {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  outline: none;
  font: inherit;
  font-size: 14px;
  color: var(--white-700);
  line-height: 21px;
}

.ui-input__field::placeholder  {
  color: var(--white-500);
  font-weight: inherit;
}

.ui-input__hint  {
  flex-shrink: 0;
  font-size: 12px;
  color: var(--white-300);
  white-space: nowrap;
  line-height: 18px;
}

.ui-input-spin-enter-active,
.ui-input-spin-leave-active  {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.ui-input-spin-enter-from,
.ui-input-spin-leave-to  {
  opacity: 0;
  transform: scale(0.6);
}
</style>
