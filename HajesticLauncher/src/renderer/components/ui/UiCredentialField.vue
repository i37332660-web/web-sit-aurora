<script setup>
import { computed, ref } from "vue";
import UiButton from "./UiButton.vue";
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  icon: {},
  value: {},
  revealable: { type: Boolean, default: true },
  editable: { type: Boolean, default: true }
});

const emit = defineEmits(["edit"]);

const MASK = "•".repeat(12);
const revealed = ref(false);
const canReveal = computed(
  () => props.revealable && props.value !== void 0 && props.value !== ""
);
const display = computed(() => revealed.value && props.value ? props.value : MASK);
</script>

<template>
  <div class="ui-credential-field">
    <div class="ui-credential-field__value">
      <UiIcon :name="icon" class="ui-credential-field__icon" />
      <span :class="['ui-credential-field__text', { masked: !revealed || !value }]">
        {{ display }}
      </span>
      <button v-if="canReveal" :key="0" type="button" class="ui-credential-field__eye" :aria-pressed="revealed" @click="revealed = !revealed">
        <UiIcon :name="revealed ? 'visibility' : 'visibility-off'" />
      </button>
    </div>
    <UiButton v-if="editable" :key="0" class="ui-credential-field__edit" @click="emit('edit')">
      <template #icon>
        <UiIcon name="edit" />
      </template>
    </UiButton>
  </div>
</template>

<style scoped>
.ui-credential-field  {
  display: flex;
  align-items: stretch;
  gap: 10px;
}

.ui-credential-field__value  {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14.5px 15px;
  background-color: var(--bg-secondary-color);
  border-radius: 8px;
}

.ui-credential-field__icon  {
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  fill: var(--white-500);
}

.ui-credential-field__text  {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 14px;
  line-height: 21px;
  color: var(--white-700);
}

.ui-credential-field__text.masked  {
  letter-spacing: 2px;
  color: var(--white-400);
}

.ui-credential-field__eye  {
  flex: 0 0 auto;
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

.ui-credential-field__eye:hover  {
  color: #fff;
}

.ui-credential-field__eye :deep(svg)  {
  fill: currentColor;
}

.ui-credential-field__edit  {
  flex: 0 0 auto;
  width: 50px;
  align-self: stretch;
  justify-content: center;
}
</style>
