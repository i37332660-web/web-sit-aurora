<script setup>
import { computed, ref, useTemplateRef, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { object } from "zod";
import SVGComponent from "../../components/media/SVGComponent.vue";
import UiButton from "../../components/ui/UiButton.vue";
import UiCheckbox from "../../components/ui/UiCheckbox.vue";
import UiIcon from "../../components/ui/UiIcon.vue";
import UiInput from "../../components/ui/UiInput.vue";
import UiPasswordInput from "../../components/ui/UiPasswordInput.vue";
import UiTextButton from "../../components/ui/UiTextButton.vue";
import UiValidationPopup from "../../components/ui/UiValidationPopup.vue";
import { emailRules, passwordRules, useInputError } from "../../validation/fieldRules";
import { schemaFromRules, useAuthForm, useAuthStore, useCaptchaGate } from "../../validation/schemaFromRules";

const { t } = useI18n();
const router = useRouter();
const store = useAuthStore();
const { requestCaptcha, notifyLastError } = useCaptchaGate();
const rememberMe = ref(false);
const foreignComputer = ref(false);
const schema = object({
  email: schemaFromRules(emailRules, { trim: true }),
  password: schemaFromRules(passwordRules)
});
const onSubmit = async (data) => {
  store.lastError = null;
  const captcha = await requestCaptcha("login");
  if (!captcha.ok) return;
  const snapshot = await store.login(data.email, data.password, captcha.solution, {
    rememberMe: rememberMe.value,
    foreignDevice: foreignComputer.value
  });
  if (snapshot === null) {
    notifyLastError();
    return;
  }
  if (snapshot.state === "requires-2fa") router.push({ name: "login-2fa" });
};
const form = useAuthForm({ email: "", password: "" }, { schema, onSubmit });
const emailInput = useTemplateRef("emailInput");
const passwordInput = useTemplateRef("passwordInput");
const emailFocused = ref(false);
function onEmailBlur() {
  emailFocused.value = false;
  form.onBlur("email");
}
const passwordFocused = ref(false);
function onPasswordBlur() {
  passwordFocused.value = false;
  form.onBlur("password");
}
const emailError = useInputError({
  value: () => form.values.email,
  focused: () => emailFocused.value,
  rules: emailRules
});
const passwordError = useInputError({
  value: () => form.values.password,
  focused: () => passwordFocused.value,
  rules: passwordRules
});
const canSubmit = computed(() => !store.busy && form.isValid.value);
const goRegister = () => router.push({ name: "register" });
const goReset = () => router.push({ name: "reset" });
watch(
  () => store.snapshot,
  (s) => {
    if (s.state === "requires-2fa") router.push({ name: "login-2fa" });
  },
  { immediate: true }
);
</script>

<template>
  <div class="login">
    <div class="top">
      <div class="head">
        <SVGComponent class="logo" path="icons/launcher/logos/majestic_id.svg" scope="ASSET" eager="" />
        <p class="subtitle">{{ t("auth.login.welcome") }}</p>
      </div>
      <form class="main" @submit.prevent="(...args) => form.submit && form.submit(...args)">
        <div class="inputs">
          <UiInput ref="emailInput" v-model="form.values.email" @update:model-value="form.onInput('email')" :title="t('auth.login.emailLabel')" :disabled="store.busy" :error="emailError" text-weight="medium" :input-props="{ type: 'text', inputmode: 'email', autocomplete: 'email', placeholder: t('auth.forms.placeholders.email'), onFocus: () => emailFocused = true, onBlur: onEmailBlur }" @keydown.enter="passwordInput?.focus()">
            <template #prefix>
              <UiIcon name="mail" class="field-icon" />
            </template>
          </UiInput>
          <UiValidationPopup :anchor="emailInput?.containerEl ?? null" :visible="emailFocused && form.values.email.length > 0" :value="form.values.email" :rules="emailRules" />
          <UiPasswordInput ref="passwordInput" v-model="form.values.password" @update:model-value="form.onInput('password')" :title="t('auth.login.passwordLabel')" :disabled="store.busy" :error="passwordError" :placeholder="t('auth.forms.placeholders.password')" autocomplete="current-password" @focus="passwordFocused = true" @blur="onPasswordBlur" @keydown.enter="form.submit()" />
          <UiValidationPopup :anchor="passwordInput?.containerEl ?? null" :visible="passwordFocused && form.values.password.length > 0" :value="form.values.password" :rules="passwordRules" />
        </div>
        <div class="checks">
          <UiCheckbox v-model="rememberMe" :disabled="foreignComputer" text-weight="medium">
            {{ t("auth.login.rememberMe") }}
          </UiCheckbox>
          <UiCheckbox v-model="foreignComputer" :disabled="rememberMe" text-weight="medium">
            {{ t("auth.login.foreignComputer") }}
          </UiCheckbox>
        </div>
        <div class="buttons">
          <UiButton class="cta" text-weight="strong" type="submit" :disabled="!canSubmit" :loading="form.isSubmitting.value">
            {{ t("auth.forms.submit.login") }}
          </UiButton>
          <UiButton class="cta" text-weight="strong" type="button" @click="goRegister">
            {{ t("auth.login.registerButton") }}
          </UiButton>
        </div>
      </form>
    </div>
    <UiTextButton class="footer" :label="t('auth.links.forgotPassword')" :btn-text="t('auth.links.recover')" @click="goReset" />
  </div>
</template>

<style scoped>
.login  {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  min-height: 100%;
  padding: 30px;
  box-sizing: border-box;
}

.top  {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.head  {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.logo  {
  flex-shrink: 0;
  width: 144px;
  height: 54px;
}

.logo :deep(svg)  {
  display: block;
  width: 100%;
  height: 100%;
}

.subtitle  {
  font-size: 13px;
  font-weight: 500;
  line-height: 19.5px;
  color: #fff;
  text-align: center;
}

.main  {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.inputs  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.checks  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.buttons  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cta  {
  width: 100%;
  justify-content: center;
  text-transform: uppercase;
}

.field-icon  {
  width: 20px;
  height: 20px;
}

.footer  {
  justify-content: center;
}
</style>
