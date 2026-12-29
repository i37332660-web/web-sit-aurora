<script setup>
import { computed, ref, useTemplateRef, watch } from "vue";
import { useI18n } from "vue-i18n";
import { toApiError } from "../../../api/bridgeError";
import UiButton from "../../../components/ui/UiButton.vue";
import UiInput from "../../../components/ui/UiInput.vue";
import UiModalBase from "../../../components/ui/UiModalBase.vue";
import UiPasswordInput from "../../../components/ui/UiPasswordInput.vue";
import UiValidationPopup from "../../../components/ui/UiValidationPopup.vue";
import { useProfileErrorMessage } from "../../../composables/useProfileErrorMessage";
import { useNotificationStore } from "../../../stores/notifications";
import { useProfileStore } from "../../../stores/profile";
import { useProjectStore } from "../../../stores/project";
import { passwordRules, useInputError } from "../../../validation/fieldRules";
import AuthenticatorPhone from "./AuthenticatorPhone.vue";

const props = defineProps({
  open: { type: Boolean }
});

const emit = defineEmits(["close"]);

const { t } = useI18n();
const project = useProjectStore();
const profile = useProfileStore();
const notify = useNotificationStore();
const formatError = useProfileErrorMessage();
const password = ref("");
const code = ref("");
const busy = ref(false);
const passwordInput = useTemplateRef("passwordInput");
const passwordFocused = ref(false);
const cleanCode = computed(() => code.value.replace(/\s+/g, ""));
const passwordError = useInputError({
  value: () => password.value,
  focused: () => passwordFocused.value,
  rules: passwordRules
});
const canSubmit = computed(
  () => !busy.value && password.value.length > 0 && cleanCode.value.length >= 6
);
watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      password.value = "";
      code.value = "";
      busy.value = false;
      passwordFocused.value = false;
    }
  }
);
async function onSubmit() {
  if (!canSubmit.value) return;
  busy.value = true;
  try {
    await profile.totpDisable({ code: cleanCode.value, password: password.value });
    notify.success(t("profile.twoFa.disabledSuccess"));
    emit("close");
  } catch (raw) {
    notify.error(formatError(toApiError(raw)) || t("profile.errors.generic"));
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <UiModalBase :open="open" :width="550" closable="" :title="t('profile.twoFa.disableTitle')" :description="t('profile.twoFa.disableDescription')" :theme="project.current ?? void 0" @close="emit('close')">
    <template #footer>
      <UiButton block="" uppercase="" text-weight="bold" :disabled="!canSubmit" @click="onSubmit">
        {{ t("profile.twoFa.disable") }}
      </UiButton>
    </template>
    <form class="disable-form" @submit.prevent="onSubmit">
      <UiPasswordInput ref="passwordInput" v-model="password" :title="t('profile.twoFa.currentPassword')" :disabled="busy" :error="passwordError" autocomplete="current-password" :placeholder="t('profile.password.placeholder')" @focus="passwordFocused = true" @blur="passwordFocused = false" />
      <UiValidationPopup :anchor="passwordInput?.containerEl ?? null" :visible="passwordFocused && password.length > 0" :value="password" :rules="passwordRules" :theme="project.current ?? void 0" />
      <div class="confirm-row">
        <AuthenticatorPhone />
        <div class="field">
          <span class="field__title">{{ t("profile.twoFa.confirmTitle") }}</span>
          <span class="field__hint">{{ t("profile.twoFa.disableCodeHint") }}</span>
          <UiInput v-model="code" :disabled="busy" text-weight="medium" :input-props="{ autocomplete: 'one-time-code', placeholder: t('profile.twoFa.codePlaceholder') }" />
        </div>
      </div>
      <button type="submit" hidden="" aria-hidden="true" />
    </form>
  </UiModalBase>
</template>

<style scoped>
.disable-form  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.confirm-row  {
  display: flex;
  gap: 20px;
  align-items: center;
}

.field  {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 5px;
}

.field__title  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
}

.field__hint  {
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--white-500);
}
</style>
