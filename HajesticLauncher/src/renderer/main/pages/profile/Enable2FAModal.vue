<script setup>
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { toApiError } from "../../../api/bridgeError";
import { useMainApi } from "../../../api/index";
import SVGComponent from "../../../components/media/SVGComponent.vue";
import UiButton from "../../../components/ui/UiButton.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiModalBase from "../../../components/ui/UiModalBase.vue";
import UiOtpInput from "../../../components/ui/UiOtpInput.vue";
import UiSpinner from "../../../components/ui/UiSpinner.vue";
import { useProfileErrorMessage } from "../../../composables/useProfileErrorMessage";
import { useNotificationStore } from "../../../stores/notifications";
import { useProfileStore } from "../../../stores/profile";
import { useProjectStore } from "../../../stores/project";
import AuthenticatorPhone from "./AuthenticatorPhone.vue";

const props = defineProps({
  open: { type: Boolean },
  mockSetup: {},
  mockBackupCodes: {}
});

const emit = defineEmits(["close"]);

const { t } = useI18n();
const project = useProjectStore();
const profile = useProfileStore();
const api = useMainApi();
const notify = useNotificationStore();
const formatError = useProfileErrorMessage();
const step = ref("setup");
const busy = ref(false);
const setup = ref(null);
const code = ref("");
const backupCodes = ref([]);
const qrSrc = computed(() => {
  const b2 = setup.value?.qrCodeBase64 ?? "";
  if (!b2) return "";
  return b2.startsWith("data:") ? b2 : `data:image/png;base64,${b2}`;
});
const canActivate = computed(() => !busy.value && setup.value !== null && code.value.length === 6);
watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) return;
    code.value = "";
    setup.value = null;
    busy.value = false;
    if (props.mockBackupCodes) {
      backupCodes.value = props.mockBackupCodes;
      step.value = "backup";
      return;
    }
    backupCodes.value = [];
    step.value = "setup";
    void fetchSetup();
  }
);
async function fetchSetup() {
  if (props.mockSetup) {
    setup.value = props.mockSetup;
    return;
  }
  try {
    setup.value = await profile.totpEnable();
  } catch (raw) {
    notify.error(formatError(toApiError(raw)) || t("profile.errors.generic"));
    emit("close");
  }
}
async function onActivate() {
  if (!canActivate.value) return;
  busy.value = true;
  try {
    const result = await profile.totpConfirm({ code: code.value });
    backupCodes.value = result.backupCodes;
    step.value = "backup";
    notify.success(t("profile.twoFa.enabledSuccess"));
  } catch (raw) {
    notify.error(formatError(toApiError(raw)) || t("profile.errors.generic"));
  } finally {
    busy.value = false;
  }
}
async function copy(text) {
  if (!text) return;
  try {
    await api.system.copyToClipboard(text);
    notify.success(t("profile.copied"));
  } catch {
    notify.error(t("profile.copyFailed"));
  }
}
</script>

<template>
  <UiModalBase :open="open" :step="step" :width="step === 'setup' ? 550 : 392" closable="" :title="step === 'backup' ? t('profile.twoFa.backupTitle') : t('profile.twoFa.enableTitle')" :description="step === 'backup' ? t('profile.twoFa.backupDescription') : t('profile.twoFa.enableDescription')" :theme="project.current ?? void 0" @close="emit('close')">
    <div v-if="step === 'setup'" :key="0" class="ga">
      <div class="ga__block">
        <SVGComponent class="ga__logo" path="icons/launcher/logos/authenticator.svg" scope="ASSET" :width="80" :height="80" eager="" />
        <div class="ga__text">
          <p class="ga__title">{{ t("profile.twoFa.downloadAppTitle") }}</p>
          <p class="ga__desc">{{ t("profile.twoFa.downloadAppDescription") }}</p>
        </div>
      </div>
      <div class="ga__divider" />
      <div class="ga__block">
        <div class="ga__qr">
          <Transition name="ga-fade" mode="out-in">
            <img v-if="qrSrc" :key="'qr'" class="ga__qr-img" :src="qrSrc" alt="" />
            <UiSpinner v-else :key="'ld'" />
          </Transition>
        </div>
        <div class="ga__text">
          <p class="ga__title">{{ t("profile.twoFa.scanTitle") }}</p>
          <p class="ga__desc">{{ t("profile.twoFa.manualCode") }}</p>
          <div class="ga__secret">
            <div class="ga__secret-box">
              <Transition name="ga-fade" mode="out-in">
                <span v-if="setup?.secret" :key="'v'">{{ setup.secret }}</span>
                <UiSpinner v-else :key="'ld'" />
              </Transition>
            </div>
            <UiButton class="ga__copy" :disabled="!setup?.secret" @click="copy(setup?.secret ?? '')">
              <template #icon>
                <UiIcon name="copy" />
              </template>
            </UiButton>
          </div>
        </div>
      </div>
      <div class="ga__divider" />
      <div class="ga__block">
        <AuthenticatorPhone />
        <div class="ga__text ga__text--confirm">
          <div class="ga__confirm-top">
            <p class="ga__title">{{ t("profile.twoFa.confirmTitle") }}</p>
            <p class="ga__desc">{{ t("profile.twoFa.confirmHint") }}</p>
            <div class="ga__code">
              <UiOtpInput v-model="code" :length="6" :disabled="busy" @complete="onActivate" />
            </div>
          </div>
          <UiButton block="" uppercase="" text-weight="bold" :disabled="!canActivate" @click="onActivate">
            {{ t("profile.twoFa.activate") }}
          </UiButton>
        </div>
      </div>
    </div>
    <div v-else :key="1" class="backup">
      <div class="backup__grid">
        <span v-for="(bc, i2) in backupCodes" :key="i2" class="backup__code">{{ bc }}</span>
      </div>
    </div>
    <template v-if="step === 'backup'" #footer>
      <UiButton block="" uppercase="" text-weight="bold" @click="copy(backupCodes.join('\n'))">
        {{ t("profile.twoFa.copyCodes") }}
      </UiButton>
      <UiButton block="" uppercase="" text-weight="bold" @click="emit('close')">
        {{ t("profile.twoFa.done") }}
      </UiButton>
    </template>
  </UiModalBase>
</template>

<style scoped>
.ga  {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ga__block  {
  display: flex;
  gap: 20px;
  align-items: center;
  width: 100%;
}

.ga__divider  {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
}

.ga__logo  {
  flex: 0 0 auto;
  width: 80px;
  height: 80px;
}

.ga__qr  {
  position: relative;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  background: var(--bg-secondary-color);
}

.ga__qr-img  {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #fff;
}

.ga__text  {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 5px;
}

.ga__title  {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
}

.ga__desc  {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
}

.ga__secret  {
  display: flex;
  gap: 5px;
  align-items: stretch;
  width: 100%;
}

.ga__secret-box  {
  display: grid;
  place-items: center;
  flex: 1;
  min-width: 0;
  height: 50px;
  padding: 8px 15px;
  background: var(--bg-secondary-color);
  border-radius: 8px;
}

.ga__secret-box span  {
  max-width: 100%;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ga__copy  {
  flex: 0 0 auto;
  width: 50px;
  height: 50px;
  padding: 0;
  justify-content: center;
}

.ga__text--confirm  {
  gap: 10px;
}

.ga__confirm-top  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
}

.ga-fade-enter-active,
.ga-fade-leave-active  {
  transition: opacity 0.25s ease;
}

.ga-fade-enter-from,
.ga-fade-leave-to  {
  opacity: 0;
}

.backup__grid  {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
  padding: 16px;
  background-color: var(--bg-secondary-color);
  border: 1px solid var(--white-100);
  border-radius: 10px;
}

.backup__code  {
  text-align: center;
  font-family: inherit;
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  letter-spacing: 1px;
  color: var(--white-700);
}
</style>
