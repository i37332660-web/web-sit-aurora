<script setup>
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  modelValue: { type: Boolean },
  textWeight: { default: "regular" },
  disabled: { type: Boolean, default: false }
});

const emit = defineEmits(["update:modelValue"]);


</script>

<template>
  <label :class="['ui-checkbox', [{ 'is-active': modelValue, disabled: disabled }, textWeight]]">
    <div class="checkbox">
      <input :checked="modelValue" :disabled="disabled" type="checkbox" @input="emit('update:modelValue', $event.target.checked)" />
      <UiIcon name="done" class="check-mark" />
    </div>
    <span><slot /></span>
  </label>
</template>

<style scoped>
label  {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

label.regular  {
  font-weight: 400;
}

label.medium  {
  font-weight: 500;
}

label.bold  {
  font-weight: 700;
}

label:hover .checkbox  {
  background-color: var(--surface-color);
}

label:hover span  {
  color: white;
}

label.disabled  {
  cursor: not-allowed;
  opacity: 0.4;
}

label.disabled:hover .checkbox  {
  background-color: var(--bg-secondary-color);
}

label.disabled:hover span  {
  color: var(--white-500);
}

label:has(input:checked) .checkbox  {
  background-color: var(--accent-color);
  border-color: var(--accent-color);
}

label:has(input:checked) .checkbox .check-mark  {
  opacity: 1;
}

label:has(input:checked) span  {
  color: white;
}

label:has(input:focus-visible) .checkbox  {
  outline: 2px solid var(--accent-color);
  outline-offset: 2px;
}

label .checkbox  {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  background-color: var(--bg-secondary-color);
  border: 1px solid var(--white-100);
  border-radius: 5px;
  transition: ease 0.2s;
  transition-property: background-color, border-color;
}

label .checkbox input  {
  appearance: none;
  position: absolute;
  inset: 0;
  margin: 0;
  opacity: 0;
  pointer-events: none;
}

label .checkbox .check-mark  {
  width: 12px;
  height: 12px;
  fill: #fff;
  transition: opacity ease 0.2s;
  opacity: 0;
}

label span  {
  flex: 1;
  min-width: 0;
  line-height: 21px;
  color: var(--white-500);
  transition: color ease 0.2s;
  font-weight: inherit;
}
</style>
