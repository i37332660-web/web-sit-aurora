<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import UiAuthIndicator from "../../../components/ui/UiAuthIndicator.vue";
import UiButton from "../../../components/ui/UiButton.vue";
import UiCredentialField from "../../../components/ui/UiCredentialField.vue";
import UiSettingRow from "../../../components/ui/UiSettingRow.vue";
import { useProfileStore } from "../../../stores/profile";
import ChangeEmailModal from "./ChangeEmailModal.vue";
import ChangePasswordModal from "./ChangePasswordModal.vue";
import Disable2FAModal from "./Disable2FAModal.vue";
import Enable2FAModal from "./Enable2FAModal.vue";

const { t } = useI18n();
const profile = useProfileStore();
const emailOpen = ref(false);
const passwordOpen = ref(false);
const enableOpen = ref(false);
const disableOpen = ref(false);
const twoFaEnabled = computed(() => profile.user?.twoFactorEnabled ?? false);
function onToggleTwoFa() {
  if (twoFaEnabled.value) disableOpen.value = true;
  else enableOpen.value = true;
}
</script>

<template>
  <div class="settings-tab">
    <UiSettingRow block="" :label="t('profile.security.email.label')" :description="t('profile.security.email.description')">
      <UiCredentialField icon="mail" :value="profile.user?.email" @edit="emailOpen = true" />
    </UiSettingRow>
    <UiSettingRow block="" :label="t('profile.security.password.label')" :description="t('profile.security.password.description')">
      <UiCredentialField icon="lock" :revealable="false" @edit="passwordOpen = true" />
    </UiSettingRow>
    <UiSettingRow :label="t('profile.security.twoFa.label')" :description="t('profile.security.twoFa.description')">
      <div class="twofa">
        <UiButton size="small" uppercase="" text-weight="bold" @click="onToggleTwoFa">
          {{ twoFaEnabled ? t("profile.security.twoFa.disable") : t("profile.security.twoFa.enable") }}
        </UiButton>
        <UiAuthIndicator :locked="twoFaEnabled" :title="twoFaEnabled ? t('profile.security.twoFa.statusOn') : t('profile.security.twoFa.statusOff')" />
      </div>
    </UiSettingRow>
    <ChangeEmailModal :open="emailOpen" @close="emailOpen = false" />
    <ChangePasswordModal :open="passwordOpen" @close="passwordOpen = false" />
    <Enable2FAModal :open="enableOpen" @close="enableOpen = false" />
    <Disable2FAModal :open="disableOpen" @close="disableOpen = false" />
  </div>
</template>

<style scoped>
.twofa  {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
