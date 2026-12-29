<script setup>
import { computed, ref, useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { object, string } from "zod";
import UiButton from "../../../components/ui/UiButton.vue";
import UiDatePicker from "../../../components/ui/UiDatePicker.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiInput from "../../../components/ui/UiInput.vue";
import UiPasswordInput from "../../../components/ui/UiPasswordInput.vue";
import UiValidationPopup from "../../../components/ui/UiValidationPopup.vue";
import { passwordRules, useInputError } from "../../../validation/fieldRules";
import { schemaFromRules, useAuthForm, useAuthStore, useCaptchaGate, useRegisterFlowStore } from "../../../validation/schemaFromRules";

const { t } = useI18n();
const router = useRouter();
const store = useAuthStore();
const flow = useRegisterFlowStore();
const { requestCaptcha, notifyLastError } = useCaptchaGate();
const schema = object({
  password: schemaFromRules(passwordRules),
  confirm: string().min(1)
});
const form = useAuthForm({ password: flow.password, confirm: "" }, { schema, onSubmit });
const passwordInput = useTemplateRef("passwordInput");
const confirmInput = useTemplateRef("confirmInput");
const focusedField = ref(null);
function focusField(field) {
  focusedField.value = field;
}
function blurField(field) {
  if (focusedField.value === field) focusedField.value = null;
  form.onBlur(field);
}
const confirmRules = [
  {
    key: "match",
    label: (tt) => tt("auth.register.passwordMatchRule"),
    test: (v) => v.length > 0 && v === form.values.password
  }
];
const passwordError = useInputError({
  value: () => form.values.password,
  focused: () => focusedField.value === "password",
  rules: passwordRules
});
const confirmError = useInputError({
  value: () => form.values.confirm,
  focused: () => focusedField.value === "confirm",
  rules: confirmRules
});
const canSubmit = computed(
  () => !store.busy && form.isValid.value && form.values.password === form.values.confirm
);
async function onSubmit(data) {
  if (data.password !== data.confirm) return;
  store.lastError = null;
  const captcha = await requestCaptcha("register");
  if (!captcha.ok) return;
  const solution = captcha.solution;
  flow.password = data.password;
  const snapshot = await store.register({
    email: flow.email,
    nickname: flow.nickname,
    password: data.password,
    ...solution === void 0 ? {} : { captcha: solution }
  });
  if (snapshot === null) {
    notifyLastError();
    return;
  }
  if (snapshot.state === "requires-email-confirm") {
    void router.push({ name: "register-confirm" });
  } else if (snapshot.state === "signed-in") {
    flow.reset();
  }
}
function goBack() {
  void router.push({ name: "register-details" });
}
</script>

<template>
  <form class="credentials-page" @submit.prevent="(...args) => form.submit && form.submit(...args)">
    <div class="inputs">
      <div class="field">
        <UiPasswordInput ref="passwordInput" v-model="form.values.password" @update:model-value="form.onInput('password')" :title="t('auth.register.password')" :disabled="store.busy" :error="passwordError" :placeholder="t('auth.register.passwordPlaceholder')" autocomplete="new-password" @focus="focusField('password')" @blur="blurField('password')" />
        <UiValidationPopup :anchor="passwordInput?.containerEl ?? null" :visible="focusedField === 'password' && form.values.password.length > 0" :value="form.values.password" :rules="passwordRules" />
      </div>
      <div class="field">
        <UiPasswordInput ref="confirmInput" v-model="form.values.confirm" @update:model-value="form.onInput('confirm')" :title="t('auth.register.passwordConfirm')" :disabled="store.busy" :error="confirmError" :placeholder="t('auth.register.passwordPlaceholder')" autocomplete="new-password" @focus="focusField('confirm')" @blur="blurField('confirm')" />
        <UiValidationPopup :anchor="confirmInput?.containerEl ?? null" :visible="focusedField === 'confirm' && form.values.confirm.length > 0" :value="form.values.confirm" :rules="confirmRules" />
      </div>
      <UiDatePicker v-model="flow.birthday" :min-age="18" :title="t('auth.register.birthday')" :hint="t('auth.register.optional')" :placeholder="t('auth.register.optional')" text-weight="medium" />
      <UiInput v-model="flow.promo" :title="t('auth.register.promo')" :hint="t('auth.register.optional')" :disabled="store.busy" text-weight="medium" :input-props="{ type: 'text', placeholder: t('auth.register.promoPlaceholder') }">
        <template #prefix>
          <UiIcon name="promo" class="field-icon" />
        </template>
      </UiInput>
    </div>
    <div class="buttons">
      <UiButton class="cta" text-weight="strong" type="submit" :disabled="!canSubmit" :loading="form.isSubmitting.value">
        {{ t("auth.register.continue") }}
      </UiButton>
      <UiButton class="cta" text-weight="strong" type="button" @click="goBack">
        {{ t("auth.register.back") }}
      </UiButton>
    </div>
  </form>
</template>

<style scoped>
.credentials-page  {
  display: flex;
  flex: 1 0 auto;
  min-height: 0;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.credentials-page .inputs  {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.credentials-page .field  {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.credentials-page .buttons  {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
}

.credentials-page .cta  {
  width: 100%;
  justify-content: center;
  text-transform: uppercase;
}

.credentials-page .field-icon  {
  width: 20px;
  height: 20px;
}
</style>
