<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { isInternalChannel } from "../../../shared/env/releaseChannel";
import { PROJECTS } from "../../../shared/project";
import ImageComponent from "../../components/media/ImageComponent.vue";
import SVGComponent from "../../components/media/SVGComponent.vue";
import UiGameBlock from "../../components/ui/UiGameBlock.vue";
import UiProfileButton from "../../components/ui/UiProfileButton.vue";
import { useFocusTrap } from "../../composables/useFocusTrap";
import { useAppStore } from "../../stores/app";
import { useMasterlistStore } from "../../stores/masterlist";
import { useProfileStore } from "../../stores/profile";
import { useProjectStore } from "../../stores/project";
import { useSettingsStore } from "../../stores/settings";

const { t } = useI18n();
const appStore = useAppStore();
const settings = useSettingsStore();
const projectStore = useProjectStore();
const masterlist = useMasterlistStore();
const profile = useProfileStore();
const hoveredProject = ref(null);
const trapRef = ref(null);
useFocusTrap(trapRef);
const roLocked = computed(() => !(appStore.initialized && isInternalChannel(appStore.channel)));
function isLockedProject(project) {
  return project === "ro" && roLocked.value;
}
function onlineFor(project) {
  if (project !== "majestic") return null;
  return masterlist.hasData ? masterlist.totalOnline : null;
}
function statusFor(project) {
  if (project === "ro") return "tech-works";
  const servers = masterlist.servers;
  if (servers.length === 0) return null;
  return servers.every((s) => s.status === "tech-works") ? "tech-works" : "online";
}
function badgeFor(project) {
  if (project !== "ro") return void 0;
  return roLocked.value ? t("main.game.comingSoon") : t("main.game.badgeNew");
}
function badgeToneFor(project) {
  if (project !== "ro") return void 0;
  return roLocked.value ? "neutral" : "success";
}
const projectAccentColorRgb = computed(
  () => hoveredProject.value ? `var(--${hoveredProject.value}-accent-color-rgb)` : "transparent"
);
const pick = async (project) => {
  if (projectStore.setting || isLockedProject(project)) return;
  await projectStore.setProject(project);
  settings.projectAutoSelected = false;
};
const hover = (project) => {
  hoveredProject.value = project;
};
</script>

<template>
  <div ref="trapRef" class="project-gate">
    <main>
      <div class="title">
        <h3>{{ t("main.game.title") }}</h3>
        <span>{{ t("main.game.subtitle") }}</span>
      </div>
      <div class="game-blocks">
        <UiGameBlock v-for="project in PROJECTS" :key="project" :project="project" :online="onlineFor(project)" :status="statusFor(project)" :badge="badgeFor(project)" :badge-tone="badgeToneFor(project)" :disabled="isLockedProject(project)" @mouseenter="hover(project)" @mouseleave="hover(null)" @click="pick(project)" />
      </div>
    </main>
    <Transition name="fade">
      <div v-if="hoveredProject" :key="0" class="proj-shadow" :style="{ '--accent-color-rgb': projectAccentColorRgb }" />
    </Transition>
    <SVGComponent class="logo" path="icons/launcher/logos/launcher/logo-inline.svg" scope="ASSET" eager="" />
    <ImageComponent class="image-bg" path="img/launcher/projects/background.webp" />
    <UiProfileButton :nickname="profile.user?.nickname ?? t('profile.account')" :avatar="profile.avatarSrc" tabindex="-1" />
  </div>
</template>

<style scoped>
.project-gate  {
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  height: 100%;
  background: var(--bg-secondary-color);
  position: fixed;
  inset: 0;
}

.project-gate::after  {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(90.05% 92.84% at 50% 0%, rgba(22, 22, 22, 0.1) 0%, #161616 100%);
}

.project-gate .image-bg  {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0.05;
  min-width: unset;
  min-height: unset;
}

.project-gate .logo  {
  position: absolute;
  top: 30px;
  left: 30px;
  z-index: 4;
  height: 30px;
}

.project-gate .logo :deep(svg)  {
  display: block;
  width: 100%;
  height: 100%;
}

.project-gate .proj-shadow  {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 3;
  background: linear-gradient(270deg, rgba(var(--accent-color-rgb), 0.1) 0%, rgba(var(--accent-color-rgb), 0) 50.48%, rgba(var(--accent-color-rgb), 0.1) 100%);
}

.project-gate .ui-profile-button  {
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 4;
  width: 100%;
  pointer-events: none;
}

.project-gate .ui-profile-button :deep(.pb-arrow)  {
  display: none;
}

.project-gate main  {
  width: 100%;
  z-index: 4;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 35px;
}

.project-gate main .title  {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.project-gate main .title h3  {
  font-weight: 700;
  text-transform: uppercase;
  color: white;
  line-height: 30px;
  font-size: 20px;
}

.project-gate main .title span  {
  font-weight: 500;
  line-height: 19.5px;
  font-size: 13px;
  color: var(--white-500);
}

.project-gate main .game-blocks  {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 30px;
}
</style>
