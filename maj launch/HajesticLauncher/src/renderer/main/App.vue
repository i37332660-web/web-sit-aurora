<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { RouterView } from "vue-router";
import { isInternalChannel } from "../../shared/env/releaseChannel";
import { useMainApi } from "../api/index";
import WindowTitlebar from "../components/layout/WindowTitlebar.vue";
import UiConfirmModal from "../components/ui/UiConfirmModal.vue";
import UiToast from "../components/ui/UiToast.vue";
import { useBackgroundRoute } from "../composables/useBackgroundRoute";
import { useDeepLinkJoin } from "../composables/useDeepLinkJoin";
import { useMinimizeOnLaunch } from "../composables/useMinimizeOnLaunch";
import { useRegion } from "../composables/useRegion";
import { useUiSounds } from "../composables/useUiSounds";
import { availableLocaleCodes, setLocale } from "../i18n/index";
import { useAppStore } from "../stores/app";
import { useDeveloperStore } from "../stores/developer";
import { useGameStore } from "../stores/game";
import { useGameFolderStore } from "../stores/gameFolder";
import { useProjectStore } from "../stores/project";
import { useSettingsStore } from "../stores/settings";
import { useSoundStore } from "../stores/sound";
import CriticalErrorOverlay from "./components/CriticalErrorOverlay.vue";
import DevModalsPanel from "./components/DevModalsPanel.vue";
import GameLaunchModal from "./components/GameLaunchModal.vue";
import NoGtaModal from "./components/NoGtaModal.vue";
import SelectProjectOverlay from "./components/SelectProjectOverlay.vue";
import SideNav from "./components/SideNav.vue";
import ModInstallModal from "./pages/mods/ModInstallModal.vue";
import ChangeGameDiskModal from "./pages/settings/ChangeGameDiskModal.vue";
import MigrateGameFilesModal from "./pages/settings/MigrateGameFilesModal.vue";

const { t } = useI18n();
const api = useMainApi();
const bgRoute = useBackgroundRoute();
const appStore = useAppStore();
const settings = useSettingsStore();
const sound = useSoundStore();
const project = useProjectStore();
const gameFolder = useGameFolderStore();
const developer = useDeveloperStore();
useUiSounds();
const gameStore = useGameStore();
useMinimizeOnLaunch();
useDeepLinkJoin();
const region = useRegion();
const regionReady = ref(false);
watch(
  [region, () => project.loaded, () => settings.loaded, () => project.current],
  ([r, projectLoaded, settingsLoaded, current]) => {
    if (!projectLoaded || !settingsLoaded || current !== null || r !== "eu") return;
    settings.projectAutoSelected = true;
    void project.setProject("majestic");
  },
  { immediate: true }
);
const showProjectGate = computed(
  () => regionReady.value && region.value !== "eu" && project.loaded && settings.loaded && (project.current === null || settings.projectAutoSelected)
);
const titlebarApi = computed(() => ({
  minimize: api.app.minimize,
  quit: api.app.quit,
  maximize: api.app.maximize,
  isMaximized: api.app.isMaximized
}));
const modalsPanelEnabled = computed(
  () => isInternalChannel(appStore.channel) && developer.flags?.modalsPanel === true
);
const noGtaOpen = ref(false);
let gtaOnboardingChecked = false;
watch(
  () => project.current,
  (current) => {
    if (current === null || gtaOnboardingChecked) return;
    gtaOnboardingChecked = true;
    void maybeOpenNoGta();
    void gameFolder.resumePendingMigration();
  },
  { immediate: true }
);
async function maybeOpenNoGta() {
  try {
    if (await api.storage.getPref("gtaAsked", false)) return;
    if (await api.gameInstall.get() !== null) return;
    if ((await api.gameInstall.detect()).length > 0) return;
    noGtaOpen.value = true;
  } catch (err) {
    console.error("GTA onboarding check failed", err);
  }
}
function onNoGtaClose() {
  noGtaOpen.value = false;
  void api.storage.setPref("gtaAsked", true);
}
onMounted(async () => {
  try {
    await Promise.all([settings.load(api.storage), appStore.init(api.app)]);
  } catch (err) {
    console.error("main bootstrap failed", err);
  }
  await api.system.getRegion().catch(() => void 0);
  regionReady.value = true;
  if (availableLocaleCodes.has(settings.locale)) void setLocale(settings.locale);
  void developer.load();
  void sound.preload("hover");
  void sound.preload("click");
});
</script>

<template>
  <div :class="['layout', { ro: project.current === 'ro' }]">
    <WindowTitlebar :api="titlebarApi" />
    <div v-if="project.current !== null" :key="0" class="body">
      <SideNav />
      <main class="content">
        <RouterView :route="bgRoute">
          <template #default="{ Component }">
            <Transition name="fade" mode="out-in"><component :is="Component" /></Transition>
          </template>
        </RouterView>
      </main>
    </div>
    <UiToast />
    <GameLaunchModal />
    <CriticalErrorOverlay />
    <ModInstallModal />
    <ChangeGameDiskModal first-choice="" :open="gameFolder.diskPromptOpen" @changed="gameFolder.resolveDiskPrompt(true)" @close="gameFolder.resolveDiskPrompt(false)" />
    <MigrateGameFilesModal />
    <UiConfirmModal :open="gameStore.alivePromptOpen" centered="" icon="warning" :title="t('game.alivePrompt.title')" :message="gameStore.alivePromptKind === 'mods' ? t('game.alivePrompt.messageMods') : t('game.alivePrompt.messagePlay')" :confirm-label="t('game.alivePrompt.confirm')" :cancel-label="t('game.alivePrompt.cancel')" :theme="project.current ?? void 0" @confirm="gameStore.resolveAlivePrompt(true)" @cancel="gameStore.resolveAlivePrompt(false)" />
    <NoGtaModal :open="noGtaOpen" @close="onNoGtaClose" />
    <RouterView name="modal">
      <template #default="{ Component }">
        <Transition name="modal"><component :is="Component" /></Transition>
      </template>
    </RouterView>
    <Transition name="gate">
      <SelectProjectOverlay v-if="showProjectGate" :key="0" />
    </Transition>
    <DevModalsPanel v-if="modalsPanelEnabled" :key="1" @open-no-gta="noGtaOpen = true" @close-no-gta="noGtaOpen = false" />
  </div>
</template>

<style scoped>
.layout  {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  color: #e7e7e7;
  background: var(--bg-primary-color);
  font-size: 14px;
  user-select: none;
  overflow: hidden;
}

.body  {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.content  {
  flex: 1;
  overflow: auto;
  min-height: 0;
}

.gate-enter-active,
.gate-leave-active  {
  transition: opacity 280ms ease;
}

.gate-enter-from,
.gate-leave-to  {
  opacity: 0;
}
</style>
