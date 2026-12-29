<script setup>
import { computed, ref } from "vue";
import x from "vue3-otp-input";

const props = defineProps({
  modelValue: { default: "" },
  length: {},
  placeholder: { default: "•" },
  disabled: { type: Boolean, default: false },
  autofocus: { type: Boolean, default: true }
});

const emit = defineEmits(["update:modelValue", "complete"]);

const placeholders = computed(() => {
  if (Array.isArray(props.placeholder)) {
    if (props.placeholder.length > 0) return props.placeholder;
    return Array.from({ length: props.length }, () => "•");
  }
  const single = props.placeholder;
  return Array.from({ length: props.length }, () => single);
});
const otpInput = ref(null);
function onBeforeInput(e) {
  const data = e.data ?? e.dataTransfer?.getData("text") ?? "";
  if (data !== "" && /\D/.test(data)) e.preventDefault();
}
defineExpose({ otpInput });
</script>

<template>
  <div class="ui-otp-input" @beforeinput="onBeforeInput">
    <x ref="otpInput" :value="modelValue" :num-inputs="length" :placeholder="placeholders" input-classes="single-otp-input" input-type="number" :should-auto-focus="autofocus" :is-disabled="disabled" @update:value="emit('update:modelValue', $event)" @on-complete="emit('complete', $event)" />
  </div>
</template>

<style scoped>
:deep(.otp-input-container)  {
  display: flex;
  flex-direction: row;
  gap: 8px;
}

:deep(.otp-input-container .single-otp-input)  {
  width: 45px;
  height: 50px;
  border-radius: 8px;
  background-color: var(--bg-secondary-color);
  border: 1px solid transparent;
  text-align: center;
  font-family: inherit;
  font-weight: 600;
  font-size: 14px;
  line-height: 21px;
  color: #fff;
  outline: none;
  transition: ease 0.2s;
  transition-property: background-color, border-color;
}

:deep(.otp-input-container .single-otp-input::placeholder)  {
  color: var(--white-300);
}

:deep(.otp-input-container .single-otp-input:focus)  {
  background-color: var(--surface-color);
  border-color: var(--accent-color);
}

:deep(.otp-input-container .single-otp-input:hover)  {
  background-color: var(--surface-color);
}

:deep(.otp-input-container .single-otp-input:disabled)  {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
