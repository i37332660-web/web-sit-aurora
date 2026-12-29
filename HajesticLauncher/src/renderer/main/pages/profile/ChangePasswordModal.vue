<script setup>
import { computed, ref, useTemplateRef, watch } from "vue";
import { useI18n } from "vue-i18n";
import { toApiError } from "../../../api/bridgeError";
import UiButton from "../../../components/ui/UiButton.vue";
import UiModalBase from "../../../components/ui/UiModalBase.vue";
import UiOtpInput from "../../../components/ui/UiOtpInput.vue";
import UiPasswordInput from "../../../components/ui/UiPasswordInput.vue";
import UiResendTimer from "../../../components/ui/UiResendTimer.vue";
import UiValidationPopup from "../../../components/ui/UiValidationPopup.vue";
import { useProfileErrorMessage } from "../../../composables/useProfileErrorMessage";
import { useNotificationStore } from "../../../stores/notifications";
import { useProfileStore } from "../../../stores/profile";
import { useProjectStore } from "../../../stores/project";
import { passwordRules, useInputError } from "../../../validation/fieldRules";

const props = defineProps({
  open: { type: Boolean },
  previewConfirm: {}
});

const emit = defineEmits(["close"]);

const { t } = useI18n();
const project = useProjectStore();
const profile = useProfileStore();
const notify = useNotificationStore();
const formatError = useProfileErrorMessage();
const step = ref("form");
const next = ref("");
const repeat = ref("");
const code = ref("");
const nextFocused = ref(false);
const repeatFocused = ref(false);
const busy = ref(false);
const confirmationType = ref(null);
const maskedEmail = ref(null);
const resendAt = ref(0);
const nextInput = useTemplateRef("nextInput");
const repeatInput = useTemplateRef("repeatInput");
const repeatRules = [
  {
    key: "match",
    label: (tt) => tt("profile.password.matchRule"),
    test: (v2) => v2.length > 0 && v2 === next.value
  }
];
const nextError = useInputError({
  value: () => next.value,
  focused: () => nextFocused.value,
  rules: passwordRules
});
const repeatError = useInputError({
  value: () => repeat.value,
  focused: () => repeatFocused.value,
  rules: repeatRules
});
const nextValid = computed(() => passwordRules.every((r) => r.test(next.value)));
const canSubmit = computed(
  () => !busy.value && nextValid.value && repeat.value.length > 0 && repeat.value === next.value
);
const canConfirm = computed(() => !busy.value && code.value.length === 6);
const description = computed(() => {
  if (step.value === "form") return t("profile.password.description");
  if (confirmationType.value === "email") {
    return maskedEmail.value ? t("profile.password.codeSentTo", { email: maskedEmail.value }) : t("profile.password.codeSent");
  }
  return t("profile.password.totpPrompt");
});
watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      step.value = "form";
      next.value = "";
      repeat.value = "";
      code.value = "";
      nextFocused.value = false;
      repeatFocused.value = false;
      busy.value = false;
      confirmationType.value = null;
      maskedEmail.value = null;
      resendAt.value = 0;
      if (props.previewConfirm) {
        confirmationType.value = props.previewConfirm;
        maskedEmail.value = props.previewConfirm === "email" ? "d***@mail.ru" : null;
        resendAt.value = props.previewConfirm === "email" ? Date.now() + 6e4 : 0;
        step.value = "confirm";
      }
    }
  }
);
async function onSubmit() {
  if (!canSubmit.value) return;
  busy.value = true;
  try {
    const confirmation = await profile.requestPasswordChange();
    confirmationType.value = confirmation.confirmationType;
    maskedEmail.value = confirmation.maskedEmail ?? null;
    resendAt.value = confirmation.resendAvailableAt ?? 0;
    code.value = "";
    step.value = "confirm";
  } catch (raw) {
    notify.error(formatError(toApiError(raw)) || t("profile.errors.generic"));
  } finally {
    busy.value = false;
  }
}
async function onConfirm() {
  if (!canConfirm.value) return;
  busy.value = true;
  try {
    await profile.confirmPasswordChange({ newPassword: next.value, code: code.value });
    notify.success(t("profile.password.success"));
    emit("close");
  } catch (raw) {
    code.value = "";
    notify.error(formatError(toApiError(raw)) || t("profile.errors.generic"));
  } finally {
    busy.value = false;
  }
}
async function onResend() {
  if (busy.value) return;
  busy.value = true;
  try {
    const confirmation = await profile.requestPasswordChange();
    resendAt.value = confirmation.resendAvailableAt ?? Date.now() + 6e4;
    notify.success(t("profile.password.codeResent"));
  } catch (raw) {
    notify.error(formatError(toApiError(raw)) || t("profile.errors.generic"));
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <UiModalBase :open="open" :step="step" icon="lock" :title="t('profile.password.title')" :description="description" :theme="project.current ?? void 0" @close="emit('close')">
    <template #footer>
      <UiButton block="" uppercase="" text-weight="bold" :disabled="busy" @click="emit('close')">
        {{ t("profile.cancel") }}
      </UiButton>
      <UiButton v-if="step === 'form'" :key="0" block="" uppercase="" text-weight="bold" :disabled="!canSubmit" @click="onSubmit">
        {{ t("profile.password.submit") }}
      </UiButton>
      <UiButton v-else :key="1" block="" uppercase="" text-weight="bold" :disabled="!canConfirm" @click="onConfirm">
        {{ t("profile.password.confirm") }}
      </UiButton>
    </template>
    <form v-if="step === 'form'" :key="0" class="pw-form" @submit.prevent="onSubmit">
      <div class="field">
        <UiPasswordInput ref="nextInput" v-model="next" :title="t('profile.password.new')" :disabled="busy" :error="nextError" autocomplete="new-password" :placeholder="t('profile.password.placeholder')" @focus="nextFocused = true" @blur="nextFocused = false" />
        <UiValidationPopup :anchor="nextInput?.containerEl ?? null" :visible="nextFocused && next.length > 0" :value="next" :rules="passwordRules" :theme="project.current ?? void 0" />
      </div>
      <div class="field">
        <UiPasswordInput ref="repeatInput" v-model="repeat" :title="t('profile.password.repeat')" :disabled="busy" :error="repeatError" autocomplete="new-password" :placeholder="t('profile.password.placeholder')" @focus="repeatFocused = true" @blur="repeatFocused = false" />
        <UiValidationPopup :anchor="repeatInput?.containerEl ?? null" :visible="repeatFocused && repeat.length > 0" :value="repeat" :rules="repeatRules" :theme="project.current ?? void 0" />
      </div>
      <button type="submit" hidden="" aria-hidden="true" />
    </form>
    <form v-else :key="1" class="pw-form" @submit.prevent="onConfirm">
      <div class="code">
        <UiOtpInput v-model="code" :length="6" :disabled="busy" @complete="onConfirm" />
      </div>
      <UiResendTimer v-if="confirmationType === 'email'" :key="0" :available-at="resendAt" :disabled="busy" @resend="onResend" />
      <button type="submit" hidden="" aria-hidden="true" />
    </form>
  </UiModalBase>
</template>

<style scoped>
.pw-form  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.field  {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.code  {
  display: flex;
  justify-content: center;
}

.code :deep(.otp-input-container)  {
  gap: 5px;
}

.code :deep(.otp-input-container > div:nth-child(4)){
  margin-left: 5px;
}

.code :deep(.otp-input-container .single-otp-input)  {
  color: white;
}
</style>
