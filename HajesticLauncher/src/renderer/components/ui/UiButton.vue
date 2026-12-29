<script setup>
import { computed } from "vue";
import UiSpinner from "./UiSpinner.vue";

const props = defineProps({
  size: { default: "medium" },
  textWeight: { default: "regular" },
  variant: { default: "surface" },
  block: { type: Boolean },
  uppercase: { type: Boolean },
  disabled: { type: Boolean },
  loading: { type: Boolean }
});

const spinnerSize = computed(() => props.size === "small" ? 18 : 20);
</script>

<template>
  <button :class="['ui-button', [size, `fw-${textWeight}`, variant, { block: block, uppercase: uppercase, 'is-loading': loading }]]" :disabled="disabled || loading">
    <span :class="['content', { 'content--hidden': loading }]">
      <slot name="icon" />
      <span v-if="$slots['default']" :key="0" class="label"><slot /></span>
    </span>
    <Transition name="btn-spinner">
      <span v-if="loading" :key="0" class="spinner"><UiSpinner :size="spinnerSize" /></span>
    </Transition>
  </button>
</template>

<style scoped>
.ui-button  {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  background-color: var(--surface-color);
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  transition: background-color 0.2s ease, filter 0.2s ease, opacity 0.2s ease;
  gap: 6px;
}

.ui-button :deep(svg)  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  fill: white;
}

.ui-button:disabled  {
  cursor: not-allowed;
  opacity: 0.5;
}

.ui-button.is-loading:disabled  {
  cursor: progress;
  opacity: 1;
}

.ui-button .content  {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 1lh;
  transition: opacity 0.15s ease;
}

.ui-button .content--hidden  {
  opacity: 0;
}

.ui-button .spinner  {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ui-button .btn-spinner-enter-active,
.ui-button .btn-spinner-leave-active  {
  transition: opacity 0.15s ease;
}

.ui-button .btn-spinner-enter-from,
.ui-button .btn-spinner-leave-to  {
  opacity: 0;
}

.ui-button.small  {
  padding: 5px 10px;
  line-height: 19.5px;
}

.ui-button.medium  {
  padding: 14.5px 10px;
  line-height: 21px;
}

.ui-button.fw-strong  {
  font-weight: 600;
}

.ui-button.fw-medium  {
  font-weight: 500;
}

.ui-button.fw-regular  {
  font-weight: 400;
}

.ui-button.fw-bold  {
  font-weight: 700;
}

.ui-button.block  {
  width: 100%;
  justify-content: center;
}

.ui-button.uppercase .label  {
  text-transform: uppercase;
}

.ui-button.surface:not(:disabled):hover  {
  background-color: var(--accent-color);
}

.ui-button.primary  {
  background-color: var(--accent-color);
}

.ui-button.primary:not(:disabled):hover  {
  filter: brightness(1.08);
}
</style>
