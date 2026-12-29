<script setup>
const props = defineProps({
  modelValue: { type: Boolean }
});

const emit = defineEmits(["update:modelValue"]);


</script>

<template>
  <input type="checkbox" :checked="modelValue" @change="emit('update:modelValue', $event.target.checked)" />
</template>

<style scoped>
input  {
  appearance: none;
  width: 36px;
  height: 20px;
  border-radius: 10px;
  background-color: #252525;
  position: relative;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

input::after  {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: white;
  transition: transform 0.2s ease;
}

input:checked::after  {
  transform: translateX(16px);
}

input:not(:disabled):hover  {
  background-color: #343434;
}

input:not(:disabled):checked  {
  background-color: var(--accent-color);
}
</style>
