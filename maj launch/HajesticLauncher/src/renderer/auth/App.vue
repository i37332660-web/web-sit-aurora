<script setup>
import { computed, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { RouterView } from "vue-router";
import { useAuthApi } from "../api/index";
import WindowTitlebar from "../components/layout/WindowTitlebar.vue";
import UiSpinner from "../components/ui/UiSpinner.vue";
import UiToast from "../components/ui/UiToast.vue";
import { useUiSounds } from "../composables/useUiSounds";
import { availableLocaleCodes, setLocale } from "../i18n/index";
import { useAppStore } from "../stores/app";
import { useSettingsStore } from "../stores/settings";
import { useSoundStore } from "../stores/sound";
import { provideCaptchaPrompt, useAuthStore } from "../validation/schemaFromRules";
import AuthPromoPanel from "./components/AuthPromoPanel.vue";
import CaptchaModal from "./components/CaptchaModal.vue";
import MajesticIdInfoModal from "./components/MajesticIdInfoModal.vue";
import { provideInfoPrompt } from "./composables/useAuthBackground";

provideCaptchaPrompt();
const info = provideInfoPrompt();
function onInfoUpdate(open) {
  if (open) info.show();
  else {
    info.hide();
    settings.majesticIdInfoSeen = true;
  }
}
const { t } = useI18n();
const api = useAuthApi();
const appStore = useAppStore();
const settings = useSettingsStore();
const sound = useSoundStore();
const authStore = useAuthStore();
useUiSounds();
const checkingAuth = computed(
  () => authStore.snapshot.state === "restoring" || authStore.snapshot.state === "signed-in"
);
const titlebarApi = computed(() => ({
  minimize: api.app.minimize,
  quit: api.app.quit,
  maximize: api.app.maximize,
  isMaximized: api.app.isMaximized
}));
onMounted(async () => {
  try {
    await Promise.all([settings.load(api.storage), appStore.init(api.app)]);
  } catch (err) {
    console.error("auth bootstrap failed", err);
  }
  if (availableLocaleCodes.has(settings.locale)) void setLocale(settings.locale);
  void sound.preload("hover");
  void sound.preload("click");
});
</script>

<template>
  <div class="layout">
    <div class="body">
      <main class="form-pane">
        <RouterView>
          <template #default="{ Component }">
            <Transition name="fade" mode="out-in"><component :is="Component" /></Transition>
          </template>
        </RouterView>
        <Transition name="fade">
          <div v-if="checkingAuth" :key="0" class="check-pane">
            <UiSpinner :size="42" />
            <p class="check-pane__title">{{ t("auth.check.title") }}</p>
          </div>
        </Transition>
      </main>
      <AuthPromoPanel class="promo-pane" />
    </div>
    <div class="titlebar-layer"><WindowTitlebar :api="titlebarApi" /></div>
    <CaptchaModal />
    <MajesticIdInfoModal :model-value="info.open.value" @update:model-value="onInfoUpdate" />
    <UiToast />
  </div>
</template>

<style scoped>
.layout  {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: var(--bg-primary-color);
  color: #fff;
  user-select: none;
}

.body  {
  display: flex;
  width: 100%;
  height: 100%;
}

.form-pane  {
  position: relative;
  flex-shrink: 0;
  width: 33.333%;
  height: 100%;
  overflow: hidden;
  background: var(--bg-primary-color);
  border-right: 1px solid var(--white-100);
}

.check-pane  {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  background: var(--bg-primary-color);
}

.check-pane__title  {
  font-size: 14px;
  font-weight: 600;
  color: var(--white-500);
}

.promo-pane  {
  flex: 1;
  min-width: 0;
}

.titlebar-layer  {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
}
</style>
