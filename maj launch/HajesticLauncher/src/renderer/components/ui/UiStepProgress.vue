<script setup>
import { ref, watch } from "vue";

const FILL_MS = 300;

const props = defineProps({
  length: {},
  modelValue: {},
  readonly: { type: Boolean, default: false }
});

const emit = defineEmits(["update:modelValue"]);

const stepClick = (step) => {
  if (!props.readonly) emit("update:modelValue", step);
};
const delays = ref([]);
let prevValue = props.modelValue;
watch(
  () => [props.modelValue, props.length],
  ([next]) => {
    const prev = prevValue;
    prevValue = next;
    const out = new Array(props.length).fill(0);
    if (next > prev) {
      for (let i = prev + 1; i <= next; i++) out[i - 1] = (i - (prev + 1)) * FILL_MS;
    } else if (next < prev) {
      for (let i = prev; i > next; i--) out[i - 1] = (prev - i) * FILL_MS;
    }
    delays.value = out;
  },
  { immediate: true }
);
</script>

<template>
  <div class="steps">
    <div v-for="i in length" :key="i" :class="['step', { readonly: readonly }]" @click="stepClick(i)">
      <span :class="['step-fill', { active: modelValue >= i }]" :style="{ transitionDelay: `${delays[i - 1] ?? 0}ms` }" />
    </div>
  </div>
</template>

<style scoped>
.steps  {
  gap: 5px;
  display: flex;
  flex-direction: row;
  width: 100%;
}

.steps .step  {
  position: relative;
  height: 4px;
  border-radius: 8px;
  background-color: var(--bg-secondary-color);
  width: 100%;
  overflow: hidden;
}

.steps .step .step-fill  {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-color: var(--accent-color);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.3s ease-in-out;
}

.steps .step .step-fill.active  {
  transform: scaleX(1);
}

.steps .step:not(.readonly)  {
  cursor: pointer;
}

.steps .step:not(.readonly):hover  {
  background-color: var(--surface-color);
}
</style>
