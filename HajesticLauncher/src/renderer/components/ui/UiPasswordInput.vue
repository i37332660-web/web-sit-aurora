<script setup>
import { computed, ref } from "vue";
import UiIcon from "./UiIcon.vue";
import UiInput from "./UiInput.vue";

const props = defineProps({
  modelValue: { default: "" },
  title: { default: "" },
  placeholder: {},
  disabled: { type: Boolean, default: false },
  autocomplete: { default: "off" },
  error: { type: Boolean, default: false }
});

const emit = defineEmits(["update:modelValue", "focus", "blur"]);

const shown = ref(false);
const inner = ref(null);
const containerEl = computed(() => inner.value?.containerEl ?? null);
function focus() {
  inner.value?.focus();
}
defineExpose({ containerEl, focus });
</script>

<template>
  <UiInput ref="inner" :model-value="modelValue" :title="title" :disabled="disabled" :error="error" text-weight="medium" :input-props="{ type: 'text', class: shown ? '' : 'pw-masked', autocomplete: autocomplete, placeholder: placeholder ?? '', onFocus: () => emit('focus'), onBlur: () => emit('blur') }" @update:model-value="emit('update:modelValue', $event)">
    <template #prefix>
      <UiIcon name="lock" class="pw-icon" />
    </template>
    <template #suffix>
      <button type="button" class="pw-eye" :aria-pressed="shown" @mousedown.prevent="() => { }" @click.stop="shown = !shown">
        <UiIcon :name="shown ? 'visibility' : 'visibility-off'" class="pw-icon" />
      </button>
    </template>
  </UiInput>
</template>

<style scoped>
.pw-icon  {
  width: 20px;
  height: 20px;
}

:deep(.pw-masked)  {
  -webkit-text-security: disc;
}

.pw-eye  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--white-500);
  cursor: pointer;
  transition: color 0.2s ease;
}

.pw-eye:hover  {
  color: #fff;
}
</style>
