<script setup>
import { useI18n } from "vue-i18n";
import { useMainApi } from "../../../api/index";
import UiButton from "../../../components/ui/UiButton.vue";
import UiNotice from "../../../components/ui/UiNotice.vue";
import UiSettingRow from "../../../components/ui/UiSettingRow.vue";
import UiToggle from "../../../components/ui/UiToggle.vue";
import { useNotificationStore } from "../../../stores/notifications";
import { useSettingsStore } from "../../../stores/settings";

const { t } = useI18n();
const settings = useSettingsStore();
const notify = useNotificationStore();
const api = useMainApi();
async function openGraphicsFolder() {
  if (!await api.system.openUserFolder("graphicsMods")) {
    notify.error(t("settings.folderOpenFailed"));
  }
}
</script>

<template>
  <div class="settings-tab">
    <UiSettingRow :label="t('settings.mods.enableSupport.label')" :description="t('settings.mods.enableSupport.description')">
      <UiToggle v-model="settings.enableModSupport" />
    </UiSettingRow>
    <UiSettingRow :label="t('settings.mods.skipVersionCheck.label')" :description="t('settings.mods.skipVersionCheck.description')">
      <UiToggle v-model="settings.skipModVersionCheck" />
    </UiSettingRow>
    <UiSettingRow :label="t('settings.mods.openFolder.label')" :description="t('settings.mods.openFolder.description')">
      <UiButton size="small" uppercase="" text-weight="bold" @click="openGraphicsFolder">
        {{ t("settings.mods.openFolder.action") }}
      </UiButton>
    </UiSettingRow>
    <UiNotice>
      <p>{{ t("settings.mods.notice.folder") }}</p>
      <p>{{ t("settings.mods.notice.supported") }}</p>
      <p>{{ t("settings.mods.notice.activate") }}</p>
      <p>{{ t("settings.mods.notice.versionCheck") }}</p>
    </UiNotice>
  </div>
</template>
