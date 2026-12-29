<script setup>
import index from "@chenfengyuan/vue-countdown";
import { ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import UiTextButton from "./UiTextButton.vue";

const props = defineProps({
  availableAt: {},
  disabled: { type: Boolean, default: false }
});

const emit = defineEmits(["resend"]);

const { t } = useI18n();
const initialMs = ref(Math.max(0, props.availableAt - Date.now()));
const canResend = ref(initialMs.value <= 0);
const countdownKey = ref(0);
watch(
  () => props.availableAt,
  (at) => {
    initialMs.value = Math.max(0, at - Date.now());
    canResend.value = initialMs.value <= 0;
    countdownKey.value += 1;
  }
);
</script>

<template>
  <div class="ui-resend">
    <div :class="['ui-resend__view', { hidden: canResend }]">
      <index :key="countdownKey" :time="initialMs" @end="canResend = true">
        <template #default="{ totalSeconds }">
          <i18n_t keypath="common.resend.in" tag="span">
            <template #seconds>
              <span class="ui-resend__num">
                <span aria-hidden="true" class="ui-resend__ghost">88</span>
                <span>{{ totalSeconds }}</span>
              </span>
            </template>
          </i18n_t>
        </template>
      </index>
    </div>
    <UiTextButton :class="['ui-resend__view', { hidden: !canResend }]" :label="t('common.resend.label')" :btn-text="t('common.resend.now')" :disabled="disabled" @click="emit('resend')" />
  </div>
</template>

<style scoped>
.ui-resend  {
  display: grid;
  place-items: center;
  font-size: 13px;
  line-height: 19.5px;
  font-weight: 500;
  color: #fff;
}

.ui-resend__view  {
  grid-area: 1/1;
  transition: opacity 0.25s ease;
}

.ui-resend__view.hidden  {
  opacity: 0;
  pointer-events: none;
}

.ui-resend__num  {
  display: inline-grid;
  place-items: center;
}

.ui-resend__num > :deep(*)  {
  grid-area: 1/1;
}

.ui-resend__ghost  {
  visibility: hidden;
}
</style>
