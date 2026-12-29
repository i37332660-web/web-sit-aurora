<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useSharedApi } from "../../../api/index";
import UiButton from "../../../components/ui/UiButton.vue";
import UiCheckbox from "../../../components/ui/UiCheckbox.vue";
import UiOtpInput from "../../../components/ui/UiOtpInput.vue";
import UiResendTimer from "../../../components/ui/UiResendTimer.vue";
import { legalLinks } from "../../../config/links";
import { useNotificationStore } from "../../../stores/notifications";
import { useAuthStore, useCaptchaGate, useRegisterFlowStore } from "../../../validation/schemaFromRules";

const { t, locale } = useI18n();
const store = useAuthStore();
const flow = useRegisterFlowStore();
const notify = useNotificationStore();
const { notifyLastError } = useCaptchaGate();
const api = useSharedApi();
const code = ref("");
const personalDataAccepted = ref(false);
const privacyAccepted = ref(false);
const legal = computed(() => legalLinks(locale.value));
const pendingEmail = computed(
  () => store.snapshot.state === "requires-email-confirm" ? store.snapshot.pendingEmail : null
);
const resendAt = ref(pendingEmail.value?.resendAvailableAt ?? 0);
function openExternal(url) {
  void api.system.openExternal(url);
}
const canSubmit = computed(
  () => !store.busy && code.value.length === 6 && personalDataAccepted.value && privacyAccepted.value
);
const submitLabel = computed(
  () => code.value.length === 6 ? t("auth.register.continue") : t("auth.register.enterCode")
);
function onComplete() {
  if (canSubmit.value) submit();
}
const submitting = ref(false);
async function submit() {
  if (!canSubmit.value || submitting.value) return;
  store.lastError = null;
  submitting.value = true;
  try {
    const snapshot = await store.registerConfirmEmail(code.value);
    if (snapshot === null) {
      notifyLastError();
      return;
    }
    if (snapshot.state === "signed-in") flow.reset();
  } finally {
    submitting.value = false;
  }
}
async function resend() {
  if (store.busy) return;
  const next = await store.registerResendEmailCode();
  if (next === null) {
    notifyLastError();
    return;
  }
  resendAt.value = next;
  notify.success(t("auth.notifications.codeSent"));
}
</script>

<template>
  <div class="confirm-page">
    <div class="content">
      <UiOtpInput v-model="code" :length="6" class="code" :disabled="submitting" @complete="onComplete" />
      <UiResendTimer :available-at="resendAt" :disabled="store.busy" @resend="resend" />
      <div class="agreements">
        <UiCheckbox v-model="personalDataAccepted" text-weight="medium">
          <i18n_t keypath="auth.register.agreements.personalData" tag="span">
            <template #link>
              <a href="#" class="rules-link" @click.stop.prevent="openExternal(legal.userAgreement)">
                {{ t("auth.register.agreements.personalDataLink") }}
              </a>
            </template>
          </i18n_t>
        </UiCheckbox>
        <UiCheckbox v-model="privacyAccepted" text-weight="medium">
          <i18n_t keypath="auth.register.agreements.privacy" tag="span">
            <template #link>
              <a href="#" class="rules-link" @click.stop.prevent="openExternal(legal.privacyPolicy)">
                {{ t("auth.register.agreements.privacyLink") }}
              </a>
            </template>
          </i18n_t>
        </UiCheckbox>
      </div>
    </div>
    <div class="buttons">
      <UiButton class="cta" text-weight="strong" type="button" :disabled="!canSubmit" :loading="submitting" @click="submit">
        <Transition name="label-fade" mode="out-in">
          <span :key="submitLabel">{{ submitLabel }}</span>
        </Transition>
      </UiButton>
    </div>
  </div>
</template>

<style scoped>
.confirm-page  {
  display: flex;
  flex: 1 0 auto;
  min-height: 0;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.confirm-page .content  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.confirm-page .code  {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.confirm-page .code :deep(.otp-input-container)  {
  gap: 5px;
}

.confirm-page .code :deep(.otp-input-container > div:nth-child(4)){
  margin-left: 5px;
}

.confirm-page .code :deep(.otp-input-container .single-otp-input)  {
  color: white;
}

.confirm-page .agreements  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.confirm-page .agreements .rules-link  {
  color: #fff;
  text-decoration: underline;
  border-radius: 3px;
  cursor: pointer;
}

.confirm-page .buttons  {
  margin-top: auto;
}

.confirm-page .cta  {
  width: 100%;
  justify-content: center;
  text-transform: uppercase;
}

.label-fade-enter-active,
.label-fade-leave-active  {
  transition: opacity 0.15s ease;
}

.label-fade-enter-from,
.label-fade-leave-to  {
  opacity: 0;
}
</style>
