<script setup>
import { computed, ref, useTemplateRef, watch } from "vue";
import { useI18n } from "vue-i18n";
import { toApiError } from "../../../api/bridgeError";
import { useMainApi } from "../../../api/index";
import UiButton from "../../../components/ui/UiButton.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiInput from "../../../components/ui/UiInput.vue";
import UiModalBase from "../../../components/ui/UiModalBase.vue";
import UiOtpInput from "../../../components/ui/UiOtpInput.vue";
import UiPasswordInput from "../../../components/ui/UiPasswordInput.vue";
import UiResendTimer from "../../../components/ui/UiResendTimer.vue";
import UiValidationPopup from "../../../components/ui/UiValidationPopup.vue";
import { availabilityItems, checkEmailAvailability, useAvailabilityCheck } from "../../../composables/useAvailabilityCheck";
import { useProfileErrorMessage } from "../../../composables/useProfileErrorMessage";
import { useNotificationStore } from "../../../stores/notifications";
import { useProfileStore } from "../../../stores/profile";
import { useProjectStore } from "../../../stores/project";
import { emailRules, normalizeFieldInput, passwordRules, useInputError } from "../../../validation/fieldRules";

const RESEND_COOLDOWN_MS = 6e4;

const props = defineProps({
  open: { type: Boolean }
});

const emit = defineEmits(["close"]);

const { t } = useI18n();
const project = useProjectStore();
const profile = useProfileStore();
const notify = useNotificationStore();
const formatError = useProfileErrorMessage();
const api = useMainApi();
const step = ref("request");
const password = ref("");
const newEmail = ref("");
const code = ref("");
const busy = ref(false);
const emailInput = useTemplateRef("emailInput");
const emailFocused = ref(false);
const passwordInput = useTemplateRef("passwordInput");
const passwordFocused = ref(false);
const resendAt = ref(0);
const emailValid = computed(() => emailRules.every((r) => r.test(newEmail.value)));
const emailCheck = useAvailabilityCheck({
  value: () => newEmail.value,
  ready: () => emailValid.value,
  query: (v2) => checkEmailAvailability((email) => api.auth.registerCheckAvailability({ email }), v2)
});
const emailExtra = computed(
  () => availabilityItems(emailCheck.state.value, {
    free: t("auth.availability.emailFree"),
    taken: t("auth.availability.emailTaken"),
    checking: t("auth.availability.checking"),
    invalid: t("auth.availability.emailInvalid")
  })
);
const passwordError = useInputError({
  value: () => password.value,
  focused: () => passwordFocused.value,
  rules: passwordRules
});
const emailError = useInputError({
  value: () => newEmail.value,
  focused: () => emailFocused.value,
  rules: emailRules,
  extraItems: () => emailExtra.value
});
const canRequest = computed(
  () => !busy.value && password.value.length > 0 && emailValid.value && emailCheck.state.value === "free"
);
const canConfirm = computed(() => !busy.value && code.value.length === 6);
function startCooldown() {
  resendAt.value = Date.now() + RESEND_COOLDOWN_MS;
}
watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      step.value = "request";
      password.value = "";
      newEmail.value = "";
      code.value = "";
      busy.value = false;
      resendAt.value = 0;
      emailFocused.value = false;
      passwordFocused.value = false;
    }
  }
);
async function sendCode() {
  busy.value = true;
  newEmail.value = normalizeFieldInput(newEmail.value);
  try {
    await profile.changeEmailRequest({ password: password.value, newEmail: newEmail.value });
    startCooldown();
    notify.info(t("profile.email.codeSent", { email: newEmail.value }));
    return true;
  } catch (raw) {
    notify.error(formatError(toApiError(raw)) || t("profile.errors.generic"));
    return false;
  } finally {
    busy.value = false;
  }
}
async function onRequest() {
  if (!canRequest.value) return;
  if (await sendCode()) {
    step.value = "confirm";
    code.value = "";
  }
}
async function onResend() {
  if (busy.value) return;
  await sendCode();
}
async function onConfirm() {
  if (!canConfirm.value) return;
  busy.value = true;
  try {
    await profile.changeEmailConfirm({ code: code.value, newEmail: newEmail.value });
    notify.success(t("profile.email.success"));
    emit("close");
  } catch (raw) {
    notify.error(formatError(toApiError(raw)) || t("profile.errors.generic"));
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <UiModalBase :open="open" :step="step" icon="mail" :title="t('profile.email.title')" :description="step === 'request' ? t('profile.email.description') : t('profile.email.codeDescription', { email: newEmail })" :theme="project.current ?? void 0" @close="emit('close')">
    <template #footer>
      <UiButton block="" uppercase="" text-weight="bold" :disabled="busy" @click="emit('close')">
        {{ t("profile.cancel") }}
      </UiButton>
      <UiButton v-if="step === 'request'" :key="0" block="" uppercase="" text-weight="bold" :disabled="!canRequest" @click="onRequest">
        {{ t("profile.email.submit") }}
      </UiButton>
      <UiButton v-else :key="1" block="" uppercase="" text-weight="bold" :disabled="!canConfirm" @click="onConfirm">
        {{ t("profile.email.confirm") }}
      </UiButton>
    </template>
    <form v-if="step === 'request'" :key="0" class="email-form" @submit.prevent="onRequest">
      <UiPasswordInput ref="passwordInput" v-model="password" :title="t('profile.email.password')" :disabled="busy" :error="passwordError" autocomplete="current-password" :placeholder="t('profile.password.placeholder')" @focus="passwordFocused = true" @blur="passwordFocused = false" />
      <UiValidationPopup :anchor="passwordInput?.containerEl ?? null" :visible="passwordFocused && password.length > 0" :value="password" :rules="passwordRules" :theme="project.current ?? void 0" />
      <UiInput ref="emailInput" v-model="newEmail" :title="t('profile.email.new')" :disabled="busy" :error="emailError" text-weight="medium" :input-props="{ type: 'text', inputmode: 'email', autocomplete: 'email', placeholder: t('profile.email.placeholder'), onFocus: () => emailFocused = true, onBlur: () => emailFocused = false }">
        <template #prefix>
          <UiIcon name="mail" class="field-icon" />
        </template>
      </UiInput>
      <UiValidationPopup :anchor="emailInput?.containerEl ?? null" :visible="emailFocused && newEmail.length > 0" :value="newEmail" :rules="emailRules" :extra-items="emailExtra" :theme="project.current ?? void 0" />
      <button type="submit" hidden="" aria-hidden="true" />
    </form>
    <form v-else :key="1" class="email-form" @submit.prevent="onConfirm">
      <div class="code">
        <UiOtpInput v-model="code" :length="6" :disabled="busy" @complete="onConfirm" />
      </div>
      <UiResendTimer :available-at="resendAt" :disabled="busy" @resend="onResend" />
      <button type="submit" hidden="" aria-hidden="true" />
    </form>
  </UiModalBase>
</template>

<style scoped>
.email-form  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.field-icon  {
  width: 20px;
  height: 20px;
}

.code  {
  display: flex;
  justify-content: center;
}
</style>
