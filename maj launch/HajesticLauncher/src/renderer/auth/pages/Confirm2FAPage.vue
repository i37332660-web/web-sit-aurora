<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import SVGComponent from "../../components/media/SVGComponent.vue";
import UiButton from "../../components/ui/UiButton.vue";
import UiOtpInput from "../../components/ui/UiOtpInput.vue";
import UiResendTimer from "../../components/ui/UiResendTimer.vue";
import { useNotificationStore } from "../../stores/notifications";
import { useAuthStore, useCaptchaGate } from "../../validation/schemaFromRules";

const { t } = useI18n();
const router = useRouter();
const store = useAuthStore();
const notify = useNotificationStore();
const { notifyLastError } = useCaptchaGate();
const code = ref("");
const twoFaEmail = computed(
  () => store.snapshot.state === "requires-2fa" && store.snapshot.twoFa.via === "email" ? store.snapshot.twoFa : null
);
const resendAt = ref(twoFaEmail.value?.resendAvailableAt ?? 0);
async function resend() {
  if (store.busy) return;
  const next = await store.loginResendCode();
  if (next === null) {
    notifyLastError();
    return;
  }
  resendAt.value = next;
  notify.success(t("auth.notifications.codeSent"));
}
const canSubmit = computed(() => code.value.length === 6 && !store.busy);
const subtitle = computed(() => {
  const snapshot = store.snapshot;
  if (snapshot.state !== "requires-2fa") return "";
  const { via, maskedEmail } = snapshot.twoFa;
  if (via === "totp") return t("auth.messages.totpPrompt");
  if (maskedEmail) return t("auth.messages.codeSentTo", { email: maskedEmail });
  return t("auth.messages.twoFaSent");
});
function onComplete() {
  if (canSubmit.value) void onSubmit();
}
async function onSubmit() {
  if (!canSubmit.value) return;
  if (store.snapshot.state !== "requires-2fa") {
    void router.push({ name: "login" });
    return;
  }
  store.lastError = null;
  const result = await store.confirm2FA(store.snapshot.twoFa.challengeId, code.value);
  if (result === null) {
    code.value = "";
    notifyLastError();
  }
}
async function goBack() {
  try {
    await store.cancelTwoFa();
  } catch (err) {
    console.warn("auth: cancelTwoFa failed", err);
  } finally {
    void router.push({ name: "login" });
  }
}
</script>

<template>
  <div class="confirm">
    <div class="top">
      <div class="head">
        <SVGComponent class="logo" path="icons/launcher/logos/majestic_id.svg" scope="ASSET" eager="" />
        <p class="subtitle">{{ subtitle }}</p>
      </div>
      <div class="content">
        <UiOtpInput v-model="code" :length="6" class="code" :disabled="store.busy" @complete="onComplete" />
        <UiResendTimer v-if="twoFaEmail" :key="0" :available-at="resendAt" :disabled="store.busy" @resend="resend" />
      </div>
    </div>
    <div class="buttons">
      <UiButton class="cta" text-weight="strong" type="button" :disabled="!canSubmit" :loading="store.busy" @click="onSubmit">
        {{ t("auth.register.enterCode") }}
      </UiButton>
      <UiButton class="cta" text-weight="strong" type="button" @click="goBack">
        {{ t("auth.links.back") }}
      </UiButton>
    </div>
  </div>
</template>

<style scoped>
.confirm  {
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

.content  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.code  {
  width: 100%;
  display: flex;
  align-items: center;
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
</style>
