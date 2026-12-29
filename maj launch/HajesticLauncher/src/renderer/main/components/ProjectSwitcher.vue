<script setup>
import { computed, onBeforeUnmount, ref } from "vue";
import { useI18n } from "vue-i18n";
import { isInternalChannel } from "../../../shared/env/releaseChannel";
import { PROJECTS } from "../../../shared/project";
import ImageComponent from "../../components/media/ImageComponent.vue";
import UiPanelButton from "../../components/ui/UiPanelButton.vue";
import { useRegion } from "../../composables/useRegion";
import { useAppStore } from "../../stores/app";
import { useNotificationStore } from "../../stores/notifications";
import { useProjectStore } from "../../stores/project";
import { useSettingsStore } from "../../stores/settings";

const SWITCH_THROTTLE_MS = 2e3;

const { t } = useI18n();
const appStore = useAppStore();
const settings = useSettingsStore();
const projectStore = useProjectStore();
const notify = useNotificationStore();
const region = useRegion();
const roLocked = computed(() => !(appStore.initialized && isInternalChannel(appStore.channel)));
function isLockedProject(p) {
  return p === "ro" && roLocked.value;
}
const visibleProjects = computed(
  () => region.value === "eu" ? PROJECTS.filter((p) => p !== "ro") : PROJECTS
);
const activeIndex = computed(
  () => projectStore.current === null ? -1 : visibleProjects.value.indexOf(projectStore.current)
);
const locked = ref(false);
let timer = null;
const busy = computed(() => projectStore.setting || locked.value);
const onClick = async (p) => {
  if (busy.value || isLockedProject(p) || projectStore.current === p) return;
  locked.value = true;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    locked.value = false;
  }, SWITCH_THROTTLE_MS);
  try {
    await projectStore.setProject(p);
    settings.projectAutoSelected = false;
  } catch {
    if (timer) clearTimeout(timer);
    locked.value = false;
    notify.error(t("common.errors.unknown"));
  }
};
onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <div v-if="region !== 'eu'" :key="0" class="switcher" :style="{ '--active-index': activeIndex }">
    <div class="selection" />
    <UiPanelButton v-for="p in visibleProjects" :key="p" role="img" :class="{ active: projectStore.current === p, disabled: busy, locked: isLockedProject(p) }" @click="onClick(p)">
      <template #prefix>
        <ImageComponent :path="`img/launcher/projects/${p}.${p === 'majestic' ? 'webp' : 'svg'}`" width="20" height="20" />
      </template>
      {{ t(`main.nav.${p}`) }}
      <template v-if="isLockedProject(p)" #suffix>
        <span class="coming-soon-tip">{{ t("main.game.comingSoon") }}</span>
      </template>
    </UiPanelButton>
  </div>
</template>

<style scoped>
.switcher  {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 15px;
  padding-left: 30px;
  padding-right: 15px;
  margin-top: 36px;
  --item-pitch: 37px;
}

.switcher .ui-panel-button  {
  transition: opacity 0.2s ease;
}

.switcher .ui-panel-button :deep(.ui-panel-button__prefix)  {
  width: 20px;
  height: 20px;
}

.switcher .ui-panel-button :deep(.ui-panel-button__prefix .img-wrap)  {
  min-width: 100%;
  min-height: 100%;
}

.switcher .ui-panel-button :deep(.ui-panel-button__label)  {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: left;
}

.switcher .ui-panel-button :deep(.ui-panel-button__suffix)  {
  width: 0;
  height: 0;
}

.switcher .ui-panel-button.disabled  {
  opacity: 0.4;
  pointer-events: none;
  cursor: not-allowed;
}

.switcher .ui-panel-button.locked  {
  position: relative;
  cursor: not-allowed;
}

.switcher .ui-panel-button.locked :deep(.ui-panel-button__prefix),
.switcher .ui-panel-button.locked :deep(.ui-panel-button__label)  {
  opacity: 0.4;
}

.switcher .ui-panel-button.locked:hover .coming-soon-tip  {
  opacity: 1;
}

.switcher .ui-panel-button .coming-soon-tip  {
  position: absolute;
  z-index: 1;
  top: calc(50% - 12px);
  right: 12px;
  width: 100%;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8px;
  border-radius: 4px;
  background: #2e2e2e;
  color: white;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
}

.switcher .ui-panel-button:not(.disabled).active  {
  color: white;
}

.switcher .ui-panel-button:not(.disabled).active :deep(.ui-panel-button__prefix img)  {
  opacity: 1;
}

.switcher .selection  {
  position: absolute;
  left: 0;
  top: 4px;
  width: 16px;
  height: 12px;
  border-radius: 0 4px 4px 0;
  background-color: var(--accent-color);
  box-shadow: 0 0 13.3px 0 rgba(var(--accent-color-rgb), 0.7);
  transform: translateY(calc(var(--active-index) * var(--item-pitch)));
  transition: transform 0.25s ease, opacity 0.2s ease;
}
</style>
