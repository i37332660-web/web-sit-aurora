<script setup>
import { computed, ref, useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { object } from "zod";
import { useSharedApi } from "../../../api/index";
import UiButton from "../../../components/ui/UiButton.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiInput from "../../../components/ui/UiInput.vue";
import UiTextButton from "../../../components/ui/UiTextButton.vue";
import UiValidationPopup from "../../../components/ui/UiValidationPopup.vue";
import { useRegion } from "../../../composables/useRegion";
import { accountRecoveryOptions } from "../../../config/links";
import { useResetFlowStore } from "../../../stores/resetFlow";
import { emailRules, useInputError } from "../../../validation/fieldRules";
import { schemaFromRules, useAuthForm, useAuthStore, useCaptchaGate } from "../../../validation/schemaFromRules";

const USER_NOT_FOUND = 1101;

const { t, locale } = useI18n();
const router = useRouter();
const store = useAuthStore();
const flow = useResetFlowStore();
const captchaGate = useCaptchaGate();
const api = useSharedApi();
const region = useRegion();
const recovery = computed(() => accountRecoveryOptions(region.value, locale.value));
const schema = object({ email: schemaFromRules(emailRules, { trim: true }) });
const form = useAuthForm({ email: flow.email }, { schema, onSubmit });
const emailInput = useTemplateRef("emailInput");
const focused = ref(false);
const notFound = ref(false);
function onBlur() {
  focused.value = false;
  form.onBlur("email");
}
function onEmailInput() {
  form.onInput("email");
  notFound.value = false;
}
const notFoundExtra = computed(
  () => notFound.value ? [{ key: "nf", label: t("auth.availability.userNotFound"), tone: "warn" }] : []
);
const emailError = useInputError({
  value: () => form.values.email,
  focused: () => focused.value,
  rules: emailRules,
  extraItems: () => notFoundExtra.value
});
const canSubmit = computed(() => !store.busy && form.isValid.value);
async function onSubmit(data) {
  notFound.value = false;
  const gate = await captchaGate.requestCaptcha("reset");
  if (!gate.ok) return;
  const ok = await store.requestPasswordReset(data.email, gate.solution);
  if (!ok) {
    const code = store.lastError?.body?.error;
    if (code === USER_NOT_FOUND) {
      notFound.value = true;
      emailInput.value?.focus();
    } else {
      captchaGate.notifyLastError();
    }
    return;
  }
  flow.email = data.email;
  void router.push({ name: "reset-confirm" });
}
function openRecovery(option) {
  void api.system.openExternal(option.url);
}
function goBack() {
  flow.reset();
  void router.push({ name: "login" });
}
</script>

<template>
  <form class="reset-email" @submit.prevent="(...args) => form.submit && form.submit(...args)">
    <div class="inputs">
      <UiInput ref="emailInput" v-model="form.values.email" @update:model-value="onEmailInput" :title="t('auth.reset.emailLabel')" :disabled="store.busy" :error="emailError" text-weight="medium" :input-props="{ type: 'text', inputmode: 'email', autocomplete: 'email', placeholder: t('auth.reset.emailPlaceholder'), onFocus: () => focused = true, onBlur }" @keydown.enter="form.submit()">
        <template #prefix>
          <UiIcon name="mail" class="field-icon" />
        </template>
      </UiInput>
      <UiValidationPopup :anchor="emailInput?.containerEl ?? null" :visible="focused && form.values.email.length > 0 || notFound" :value="form.values.email" :rules="emailRules" :extra-items="notFoundExtra" />
    </div>
    <div class="buttons">
      <UiButton class="cta" text-weight="strong" type="submit" :disabled="!canSubmit" :loading="form.isSubmitting.value">
        {{ t("auth.reset.continue") }}
      </UiButton>
      <UiButton class="cta" text-weight="strong" type="button" @click="goBack">
        {{ t("auth.reset.back") }}
      </UiButton>
    </div>
    <UiTextButton v-for="opt in recovery" :key="opt.url" class="footer" :label="opt.label ?? t('auth.reset.forgotEmailLabel')" :btn-text="t('auth.reset.forgotEmailAction')" @click="openRecovery(opt)" />
  </form>
</template>

<style scoped>
.reset-email  {
  display: flex;
  flex: 1 0 auto;
  min-height: 0;
  flex-direction: column;
  gap: 16px;
}

.reset-email .inputs  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.reset-email .buttons  {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
}

.reset-email .footer  {
  justify-content: center;
}

.reset-email .cta  {
  width: 100%;
  justify-content: center;
  text-transform: uppercase;
}

.reset-email .field-icon  {
  width: 20px;
  height: 20px;
}
</style>
