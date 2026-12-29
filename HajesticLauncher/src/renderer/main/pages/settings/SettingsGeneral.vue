<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../../../api/index";
import UiButton from "../../../components/ui/UiButton.vue";
import UiDropdown from "../../../components/ui/UiDropdown.vue";
import UiSettingRow from "../../../components/ui/UiSettingRow.vue";
import UiSlider from "../../../components/ui/UiSlider.vue";
import UiToggle from "../../../components/ui/UiToggle.vue";
import { useRegionSelect } from "../../../composables/useRegionSelect";
import { selectableLanguages, setLocale } from "../../../i18n/index";
import { useNotificationStore } from "../../../stores/notifications";
import { useSettingsStore } from "../../../stores/settings";

const { t, locale } = useI18n();
const settings = useSettingsStore();
const notify = useNotificationStore();
const api = useMainApi();
const { region, regions, pick: setRegion } = useRegionSelect();
const regionItems = computed(
  () => regions.value.map((r) => ({
    text: t(`settings.general.region.${r}`),
    image: `icons/regions/${r}.svg`
  }))
);
const regionIndex = computed(() => Math.max(0, regions.value.indexOf(region.value)));
function onRegion(index) {
  const next = index === null ? void 0 : regions.value[index];
  if (next !== void 0) setRegion(next);
}
const languages = selectableLanguages;
const flagPath = (code) => `icons/launcher/flags/${code}.svg`;
const languageItems = computed(
  () => languages.map((lang) => ({ text: lang.title, image: flagPath(lang.code) }))
);
const languageIndex = computed(() => languages.findIndex((lang) => lang.code === locale.value));
function onLanguage(index) {
  const lang = index === null ? void 0 : languages[index];
  if (lang !== void 0) void applyLocale(lang.code);
}
async function applyLocale(code) {
  await setLocale(code);
  settings.locale = code;
}
const volume = computed(() => Math.round(settings.soundVolume * 100));
function onVolume(value) {
  settings.soundVolume = value / 100;
}
async function openMultiplayer() {
  if (!await api.system.openUserFolder("multiplayer")) {
    notify.error(t("settings.folderOpenFailed"));
  }
}
</script>

<template>
  <div class="settings-tab">
    <UiSettingRow block="" :label="t('settings.general.region.label')" :description="t('settings.general.region.description')">
      <UiDropdown :items="regionItems" :model-value="regionIndex" @update:model-value="onRegion" />
    </UiSettingRow>
    <UiSettingRow block="" :label="t('settings.general.language.label')" :description="t('settings.general.language.description')">
      <UiDropdown :items="languageItems" :model-value="languageIndex" @update:model-value="onLanguage" />
    </UiSettingRow>
    <UiSettingRow :label="t('settings.general.volume.label')" :description="t('settings.general.volume.description')">
      <UiSlider class="volume" show-value="" :model-value="volume" @update:model-value="onVolume" />
    </UiSettingRow>
    <UiSettingRow :label="t('settings.general.multiplayerFolder.label')" :description="t('settings.general.multiplayerFolder.description')">
      <UiButton size="small" uppercase="" text-weight="bold" @click="openMultiplayer">
        {{ t("settings.general.multiplayerFolder.action") }}
      </UiButton>
    </UiSettingRow>
    <UiSettingRow :label="t('settings.general.hideAfterBoot.label')" :description="t('settings.general.hideAfterBoot.description')">
      <UiToggle v-model="settings.hideAfterBootGame" />
    </UiSettingRow>
    <UiSettingRow :label="t('settings.general.showHidden.label')" :description="t('settings.general.showHidden.description')">
      <UiToggle v-model="settings.showHiddenServers" />
    </UiSettingRow>
  </div>
</template>

<style scoped>
.volume  {
  width: 220px;
}
</style>
