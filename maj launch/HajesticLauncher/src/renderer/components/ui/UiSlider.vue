<script setup>
import { computed } from "vue";

const props = defineProps({
  modelValue: { default: 0 },
  min: { default: 0 },
  max: { default: 100 },
  step: { default: 1 },
  showValue: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  textWeight: { default: "medium" }
});

const emit = defineEmits(["update:modelValue"]);

const fillPercent = computed(() => (props.modelValue - props.min) / (props.max - props.min) * 100);
const fillStyle = computed(() => ({ "--fill": `${fillPercent.value.toString()}%` }));
function onInput(e2) {
  emit("update:modelValue", Number(e2.target.value));
}
</script>

<template>
  <div :class="['ui-slider', [{ 'ui-slider--disabled': disabled }, textWeight]]">
    <input type="range" class="ui-slider__track" :style="fillStyle" :min="min" :max="max" :step="step" :value="modelValue" :disabled="disabled" @input="onInput" />
    <span v-if="showValue" :key="0" class="ui-slider__value">{{ modelValue }}</span>
  </div>
</template>

<style scoped>
.ui-slider  {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.ui-slider.regular .ui-slider__value  {
  font-weight: 400;
}

.ui-slider.medium .ui-slider__value  {
  font-weight: 500;
}

.ui-slider.bold .ui-slider__value  {
  font-weight: 700;
}

.ui-slider--disabled  {
  opacity: 0.4;
  pointer-events: none;
}

.ui-slider:hover .ui-slider__track  {
  --track-color: #3a3a3a;
}

.ui-slider:hover .ui-slider__value  {
  color: white;
  transition: color 0.2s ease;
}

.ui-slider__track  {
  flex: 1;
  appearance: none;
  height: 4px;
  border-radius: 5px;
  outline: none;
  cursor: pointer;
  --track-color: #2e2e2e;
  background: linear-gradient(to right, var(--accent-color) 0%, var(--accent-color) var(--fill), var(--track-color) var(--fill), var(--track-color) 100%);
  transition: --track-color 0.2s ease;
}

.ui-slider__track::-webkit-slider-thumb  {
  appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: white;
  cursor: pointer;
  transition: transform 0.15s ease;
}

.ui-slider__track:focus-visible::-webkit-slider-thumb  {
  box-shadow: 0 0 0 2px var(--bg-primary-color), 0 0 0 4px var(--accent-color);
}

.ui-slider__value  {
  font-size: 13px;
  font-weight: 500;
  color: var(--white-600);
  min-width: 30px;
  text-align: center;
  flex-shrink: 0;
}
</style>
