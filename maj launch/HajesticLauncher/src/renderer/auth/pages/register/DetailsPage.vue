<script setup>
import { computed, ref, useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { object } from "zod";
import { useAuthApi } from "../../../api/index";
import UiButton from "../../../components/ui/UiButton.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiInput from "../../../components/ui/UiInput.vue";
import UiValidationPopup from "../../../components/ui/UiValidationPopup.vue";
import { availabilityItems, checkEmailAvailability, useAvailabilityCheck } from "../../../composables/useAvailabilityCheck";
import { emailRules, nicknameRules, useInputError } from "../../../validation/fieldRules";
import { schemaFromRules, useAuthForm, useAuthStore, useCaptchaGate, useRegisterFlowStore } from "../../../validation/schemaFromRules";

const { t } = useI18n();
const router = useRouter();
const store = useAuthStore();
const flow = useRegisterFlowStore();
const api = useAuthApi();
const { notifyLastError } = useCaptchaGate();
const schema = object({
  nickname: schemaFromRules(nicknameRules, { trim: true }),
  email: schemaFromRules(emailRules, { trim: true })
});
const form = useAuthForm({ nickname: flow.nickname, email: flow.email }, { schema, onSubmit });
const loginInput = useTemplateRef("loginInput");
const emailInput = useTemplateRef("emailInput");
const focusedField = ref(null);
function focusField(field) {
  focusedField.value = field;
}
function blurField(field) {
  if (focusedField.value === field) focusedField.value = null;
  form.onBlur(field);
}
const nickCheck = useAvailabilityCheck({
  value: () => form.values.nickname,
  ready: () => nicknameRules.every((r) => r.test(form.values.nickname)),
  query: async (v) => {
    try {
      return (await api.auth.registerCheckAvailability({ nickname: v })).loginAvailable;
    } catch {
      return null;
    }
  }
});
const emailCheck = useAvailabilityCheck({
  value: () => form.values.email,
  ready: () => emailRules.every((r) => r.test(form.values.email)),
  query: (v) => checkEmailAvailability((email) => api.auth.registerCheckAvailability({ email }), v)
});
const nickExtra = computed(
  () => availabilityItems(nickCheck.state.value, {
    free: t("auth.availability.loginFree"),
    taken: t("auth.availability.loginTaken"),
    checking: t("auth.availability.checking")
  })
);
const emailExtra = computed(
  () => availabilityItems(emailCheck.state.value, {
    free: t("auth.availability.emailFree"),
    taken: t("auth.availability.emailTaken"),
    checking: t("auth.availability.checking"),
    invalid: t("auth.availability.emailInvalid")
  })
);
const nickError = useInputError({
  value: () => form.values.nickname,
  focused: () => focusedField.value === "nickname",
  rules: nicknameRules,
  extraItems: () => nickExtra.value
});
const emailError = useInputError({
  value: () => form.values.email,
  focused: () => focusedField.value === "email",
  rules: emailRules,
  extraItems: () => emailExtra.value
});
const canSubmit = computed(
  () => !store.busy && form.isValid.value && nickCheck.state.value === "free" && emailCheck.state.value === "free"
);
async function onSubmit(data) {
  const result = await store.registerCheckAvailability({
    email: data.email,
    nickname: data.nickname
  });
  if (result === null) {
    notifyLastError();
    return;
  }
  if (!result.loginAvailable) {
    nickCheck.state.value = "taken";
    loginInput.value?.focus();
    return;
  }
  if (!result.emailAvailable) {
    emailCheck.state.value = "taken";
    emailInput.value?.focus();
    return;
  }
  flow.nickname = data.nickname;
  flow.email = data.email;
  void router.push({ name: "register-credentials" });
}
function goBack() {
  flow.reset();
  void router.push({ name: "login" });
}
</script>

<template>
  <form class="details-page" @submit.prevent="(...args) => form.submit && form.submit(...args)">
    <div class="inputs">
      <UiInput ref="loginInput" v-model="form.values.nickname" @update:model-value="form.onInput('nickname')" :title="t('auth.register.loginLabel')" :disabled="store.busy" :error="nickError" text-weight="medium" :input-props="{ type: 'text', inputmode: 'text', autocomplete: 'username', placeholder: t('auth.register.loginPlaceholder'), onFocus: () => focusField('nickname'), onBlur: () => blurField('nickname') }" @keydown.enter="emailInput?.focus()">
        <template #prefix>
          <UiIcon name="user" class="field-icon" />
        </template>
      </UiInput>
      <UiValidationPopup :anchor="loginInput?.containerEl ?? null" :visible="focusedField === 'nickname' && form.values.nickname.length > 0" :value="form.values.nickname" :rules="nicknameRules" :extra-items="nickExtra" />
      <UiInput ref="emailInput" v-model="form.values.email" @update:model-value="form.onInput('email')" :title="t('auth.register.emailLabel')" :disabled="store.busy" :error="emailError" text-weight="medium" :input-props="{ type: 'text', inputmode: 'email', autocomplete: 'email', placeholder: t('auth.register.emailPlaceholder'), onFocus: () => focusField('email'), onBlur: () => blurField('email') }" @keydown.enter="form.submit()">
        <template #prefix>
          <UiIcon name="mail" class="field-icon" />
        </template>
      </UiInput>
      <UiValidationPopup :anchor="emailInput?.containerEl ?? null" :visible="focusedField === 'email' && form.values.email.length > 0" :value="form.values.email" :rules="emailRules" :extra-items="emailExtra" />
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
.details-page  {
  display: flex;
  flex: 1 0 auto;
  min-height: 0;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.details-page .inputs  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.details-page .buttons  {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
}

.details-page .cta  {
  width: 100%;
  justify-content: center;
  text-transform: uppercase;
}

.details-page .field-icon  {
  width: 20px;
  height: 20px;
}
</style>
