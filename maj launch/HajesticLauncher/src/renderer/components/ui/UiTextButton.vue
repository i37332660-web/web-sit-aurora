<script setup>
const props = defineProps({
  label: {},
  btnText: {},
  disabled: { type: Boolean }
});

const emit = defineEmits(["click"]);


</script>

<template>
  <div class="ui-text-button">
    <span class="ui-text-button__label">{{ label }}</span>
    <button type="button" :disabled="disabled" @click="emit('click')">
      {{ btnText }}
    </button>
  </div>
</template>

<style scoped>
.ui-text-button  {
  display: flex;
  flex-direction: row;
}

.ui-text-button__label  {
  padding: 4.5px 8px;
  font-weight: 500;
  font-size: 14px;
  line-height: 21px;
  color: var(--white-500);
}

.ui-text-button button  {
  border: none;
  background-color: transparent;
  cursor: pointer;
  color: var(--white-700);
  border-radius: 5px;
  padding: 4.5px 16px;
  font-weight: 500;
  transition: ease 0.2s;
  transition-property: background-color, color;
}

.ui-text-button button:disabled  {
  cursor: not-allowed;
  opacity: 0.5;
}

.ui-text-button button:not(:disabled):hover  {
  background-color: var(--surface-color);
  color: white;
}
</style>
