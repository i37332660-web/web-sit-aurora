<script setup>
import { computed, ref, useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { object, string } from "zod";
import UiButton from "../../../components/ui/UiButton.vue";
import UiOtpInput from "../../../components/ui/UiOtpInput.vue";
import UiPasswordInput from "../../../components/ui/UiPasswordInput.vue";
import UiResendTimer from "../../../components/ui/UiResendTimer.vue";
import UiValidationPopup from "../../../components/ui/UiValidationPopup.vue";
import { useNotificationStore } from "../../../stores/notifications";
import { useResetFlowStore } from "../../../stores/resetFlow";
import { passwordRules, useInputError } from "../../../validation/fieldRules";
import { schemaFromRules, useAuthForm, useAuthStore, useCaptchaGate } from "../../../validation/schemaFromRules";

const COOLDOWN_MS = 6e4;

const { t } = useI18n();
const router = useRouter();
const store = useAuthStore();
const flow = useResetFlowStore();
const captchaGate = useCaptchaGate();
const notify = useNotificationStore();
const code = ref("");
const resendAt = ref(Date.now() + COOLDOWN_MS);
const focused = ref(false);
const confirmFocused = ref(false);
const schema = object({
  password: schemaFromRules(passwordRules),
  confirm: string().min(1)
});
const form = useAuthForm({ password: "", confirm: "" }, { schema, onSubmit });
const passwordInput = useTemplateRef("passwordInput");
const confirmInput = useTemplateRef("confirmInput");
function onPasswordBlur() {
  focused.value = false;
  form.onBlur("password");
}
const confirmRules = [
  {
    key: "match",
    label: (tt) => tt("auth.reset.passwordMatchRule"),
    test: (v) => v.length > 0 && v === form.values.password
  }
];
const passwordError = useInputError({
  value: () => form.values.password,
  focused: () => focused.value,
  rules: passwordRules
});
const confirmError = useInputError({
  value: () => form.values.confirm,
  focused: () => confirmFocused.value,
  rules: confirmRules
});
const canSubmit = computed(
  () => !store.busy && code.value.length === 6 && form.isValid.value && form.values.password === form.values.confirm
);
async function onSubmit(data) {
  if (code.value.length !== 6 || data.password !== data.confirm) return;
  store.lastError = null;
  const ok = await store.confirmPasswordReset(code.value, data.password);
  if (!ok) {
    captchaGate.notifyLastError();
    return;
  }
  flow.reset();
  notify.success(t("auth.notifications.passwordChanged"));
  void router.push({ name: "login" });
}
const resending = ref(false);
async function resend() {
  if (resending.value || store.busy) return;
  store.lastError = null;
  resending.value = true;
  try {
    const gate = await captchaGate.requestCaptcha("reset");
    if (!gate.ok) return;
    const ok = await store.requestPasswordReset(flow.email, gate.solution);
    if (!ok) {
      captchaGate.notifyLastError();
      return;
    }
    resendAt.value = Date.now() + COOLDOWN_MS;
    notify.success(t("auth.notifications.codeSent"));
  } finally {
    resending.value = false;
  }
}
function goBack() {
  void router.push({ name: "reset-email" });
}
</script>

<template>
  <form class="reset-confirm" @submit.prevent="(...args) => form.submit && form.submit(...args)">
    <div class="inputs">
      <UiOtpInput v-model="code" :length="6" class="code" />
      <UiResendTimer :available-at="resendAt" :disabled="resending || store.busy" @resend="resend" />
      <div class="field">
        <UiPasswordInput ref="passwordInput" v-model="form.values.password" @update:model-value="form.onInput('password')" :title="t('auth.reset.newPassword')" :disabled="store.busy" :error="passwordError" :placeholder="t('auth.reset.passwordPlaceholder')" autocomplete="new-password" @focus="focused = true" @blur="onPasswordBlur" />
        <UiValidationPopup :anchor="passwordInput?.containerEl ?? null" :visible="focused && form.values.password.length > 0" :value="form.values.password" :rules="passwordRules" />
      </div>
      <div class="field">
        <UiPasswordInput ref="confirmInput" v-model="form.values.confirm" @update:model-value="form.onInput('confirm')" :title="t('auth.reset.passwordConfirm')" :disabled="store.busy" :error="confirmError" :placeholder="t('auth.reset.passwordPlaceholder')" autocomplete="new-password" @focus="confirmFocused = true" @blur="confirmFocused = false" />
        <UiValidationPopup :anchor="confirmInput?.containerEl ?? null" :visible="confirmFocused && form.values.confirm.length > 0" :value="form.values.confirm" :rules="confirmRules" />
      </div>
    </div>
    <div class="buttons">
      <UiButton class="cta" text-weight="strong" type="submit" :disabled="!canSubmit" :loading="form.isSubmitting.value">
        {{ t("auth.reset.changePassword") }}
      </UiButton>
      <UiButton class="cta" text-weight="strong" type="button" @click="goBack">
        {{ t("auth.reset.back") }}
      </UiButton>
    </div>
  </form>
</template>

<style scoped>
.reset-confirm  {
  display: flex;
  flex: 1 0 auto;
  min-height: 0;
  flex-direction: column;
  gap: 16px;
}

.reset-confirm .inputs  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.reset-confirm .code  {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.reset-confirm .code :deep(.otp-input-container)  {
  gap: 5px;
}

.reset-confirm .code :deep(.otp-input-container > div:nth-child(4)){
  margin-left: 5px;
}

.reset-confirm .code :deep(.otp-input-container .single-otp-input)  {
  color: white;
}

.reset-confirm .field  {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.reset-confirm .buttons  {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
}

.reset-confirm .cta  {
  width: 100%;
  justify-content: center;
  text-transform: uppercase;
}
</style>
