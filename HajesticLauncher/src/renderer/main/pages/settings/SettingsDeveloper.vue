<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../../../api/index";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiInput from "../../../components/ui/UiInput.vue";
import UiSettingRow from "../../../components/ui/UiSettingRow.vue";
import UiToggle from "../../../components/ui/UiToggle.vue";
import { useDeveloperStore } from "../../../stores/developer";
import { useNotificationStore } from "../../../stores/notifications";
import BranchPicker from "./BranchPicker.vue";

const { t } = useI18n();
const api = useMainApi();
const notify = useNotificationStore();
const developer = useDeveloperStore();
const branch = ref("release");
const cdnToken = ref("");
const debug = ref(false);
const skipBranchCheck = ref(false);
const skipServerResourcesCheck = ref(false);
const modalsPanel = ref(false);
const serverAddress = ref("");
const serverAddressSaving = ref(false);
function applyFlags(flags) {
  branch.value = flags.branch;
  cdnToken.value = flags.cdnToken;
  debug.value = flags.debug;
  skipBranchCheck.value = flags.skipBranchCheck;
  skipServerResourcesCheck.value = flags.skipServerResourcesCheck;
  modalsPanel.value = flags.modalsPanel;
}
function onBranch(next) {
  if (next === branch.value) return;
  branch.value = next;
  void developer.setFlag("branch", next);
}
function onToggle(key, value) {
  if (key === "debug") debug.value = value;
  else if (key === "skipBranchCheck") skipBranchCheck.value = value;
  else if (key === "skipServerResourcesCheck") skipServerResourcesCheck.value = value;
  else modalsPanel.value = value;
  void developer.setFlag(key, value);
}
let tokenTimer = null;
function onToken(value) {
  cdnToken.value = value;
  if (tokenTimer !== null) clearTimeout(tokenTimer);
  tokenTimer = setTimeout(() => {
    tokenTimer = null;
    void developer.setFlag("cdnToken", cdnToken.value);
  }, 500);
}
async function saveServerAddress() {
  serverAddressSaving.value = true;
  try {
    const result = await api.fivem.setServerAddress(serverAddress.value);
    if (result?.ok) notify.success(result.message || "Адрес сервера сохранён.");
    else notify.error(result?.message || "Не удалось сохранить адрес сервера.");
  } catch {
    notify.error("Не удалось сохранить адрес сервера.");
  } finally {
    serverAddressSaving.value = false;
  }
}
async function copyToken() {
  if (!cdnToken.value) return;
  try {
    await api.system.copyToClipboard(cdnToken.value);
    notify.success(t("settings.developer.cdnToken.copied"));
  } catch {
    notify.error(t("settings.developer.cdnToken.copyFailed"));
  }
}
onMounted(async () => {
  await developer.load();
  if (developer.flags !== null) applyFlags(developer.flags);
  try {
    const status = await api.fivem.getStatus();
    serverAddress.value = status.serverAddress || "";
  } catch {}
});
onBeforeUnmount(() => {
  if (tokenTimer !== null) {
    clearTimeout(tokenTimer);
    tokenTimer = null;
    void developer.setFlag("cdnToken", cdnToken.value);
  }
});
</script>

<template>
  <div class="settings-tab">
    <UiSettingRow block="" label="IP:порт сервера FiveM">
      <div class="dev-server-address">
        <UiInput :model-value="serverAddress" :input-props="{ placeholder: 'например, 123.45.67.89:30120' }" @update:model-value="serverAddress = $event" />
        <button type="button" class="dev-save" :disabled="serverAddressSaving" @click="saveServerAddress">
          {{ serverAddressSaving ? "Сохранение..." : "Сохранить" }}
        </button>
      </div>
    </UiSettingRow>
    <UiSettingRow block="" :label="t('settings.developer.branch.label')">
      <BranchPicker :model-value="branch" @update:model-value="onBranch" />
    </UiSettingRow>
    <UiSettingRow block="" :label="t('settings.developer.cdnToken.label')">
      <UiInput :model-value="cdnToken" :input-props="{ placeholder: t('settings.developer.cdnToken.placeholder') }" @update:model-value="onToken">
        <template #suffix>
          <button type="button" class="dev-copy" :title="t('settings.developer.cdnToken.copy')" @click.stop.prevent="copyToken">
            <UiIcon name="copy" />
          </button>
        </template>
      </UiInput>
    </UiSettingRow>
    <UiSettingRow :label="t('settings.developer.debug.label')">
      <UiToggle :model-value="debug" @update:model-value="(v2) => onToggle('debug', v2)" />
    </UiSettingRow>
    <UiSettingRow :label="t('settings.developer.skipBranchCheck.label')">
      <UiToggle :model-value="skipBranchCheck" @update:model-value="(v2) => onToggle('skipBranchCheck', v2)" />
    </UiSettingRow>
    <UiSettingRow :label="t('settings.developer.skipServerResourcesCheck.label')">
      <UiToggle :model-value="skipServerResourcesCheck" @update:model-value="(v2) => onToggle('skipServerResourcesCheck', v2)" />
    </UiSettingRow>
    <UiSettingRow :label="t('settings.developer.modalsPanel.label')">
      <UiToggle :model-value="modalsPanel" @update:model-value="(v2) => onToggle('modalsPanel', v2)" />
    </UiSettingRow>
  </div>
</template>

<style scoped>
.dev-server-address { display: flex; align-items: center; gap: 8px; width: 100%; }
.dev-save { flex: 0 0 auto; padding: 8px 12px; border: 0; border-radius: 6px; background: var(--accent-color); color: #fff; cursor: pointer; }
.dev-save:disabled { opacity: .6; cursor: default; }
.dev-copy  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: none;
  color: inherit;
  cursor: pointer;
}

.dev-copy :deep(svg)  {
  width: 20px;
  height: 20px;
  fill: currentColor;
}

.dev-copy:hover  {
  color: var(--accent-color);
}
</style>
