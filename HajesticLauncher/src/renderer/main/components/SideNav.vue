<script setup>
import AuroraLogo from "../../components/ui/AuroraLogo.vue";
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { isInternalChannel } from "../../../shared/env/releaseChannel";
import { useMainApi } from "../../api/index";
import SVGComponent from "../../components/media/SVGComponent.vue";
import UiIcon from "../../components/ui/UiIcon.vue";
import UiPanelButton from "../../components/ui/UiPanelButton.vue";
import UiProfileButton from "../../components/ui/UiProfileButton.vue";
import UiSpinner from "../../components/ui/UiSpinner.vue";
import { useRegion } from "../../composables/useRegion";
import { useSiteHandoff } from "../../composables/useSiteHandoff";
import { resolveSiteLinks } from "../../config/links";
import { useAppStore } from "../../stores/app";
import { useProfileStore } from "../../stores/profile";
import { useProjectStore } from "../../stores/project";
import ProjectSwitcher from "./ProjectSwitcher.vue";

const { t } = useI18n();
const api = useMainApi();
const router = useRouter();
const route = useRoute();
const profile = useProfileStore();
const appStore = useAppStore();
const project = useProjectStore();
const region = useRegion();
const { pending: depositPending, open: openDeposit } = useSiteHandoff("deposit");
const openExternal = (url) => api.system.openExternal(url);
const onExternalClick = (el) => {
  if (!el.to) return;
  void openExternal(el.to);
};
const routeName = computed(() => String(route.name ?? ""));
const isSettingsActive = (el) => el.to === "/settings" && routeName.value.startsWith("settings");
const openProfile = () => {
  void router.push("/profile/security");
};
const goPlay = () => {
  void router.push("/play");
};
const isInternalBuild = computed(() => isInternalChannel(appStore.channel));
const items = computed(() => {
  const links = resolveSiteLinks(project.current, region.value);
  const playGroup = [
    { icon: "gamepad", type: "internal", to: "/play", label: "main.nav.play" }
  ];

  playGroup.push({ icon: "news", type: "internal", to: "/news", label: "main.nav.news" });
  playGroup.push({
    icon: "discussion",
    type: "external",
    to: "",
    label: "main.nav.forum"
  });
  playGroup.push({
    icon: "discord",
    type: "external",
    to: "",
    label: "main.nav.discord"
  });
  const utilityGroup = [
    {
      icon: "deposit",
      type: "external",
      to: "",
      label: "main.nav.deposit",
      placeholder: true
    }
  ];


  return [
    { type: "hr" },
    playGroup,
    { type: "hr" },
    utilityGroup,
    { type: "hr" },
    [
      { icon: "mods", type: "internal", to: "/mods", label: "main.nav.mods" },
      { icon: "settings", type: "internal", to: "/settings", label: "main.nav.settings" }
    ]
  ];
});
</script>

<template>
  <nav class="sidenav">
    <button class="logo" type="button" aria-label="Aurora Launcher — Играть" @click="goPlay"><AuroraLogo /></button>

    <div class="sidebar">
      <template v-for="(item, i2) in items">
      <div v-if="'type' in item && item.type === 'hr'" :key="`hr-${i2}`" class="hr" />
      <div v-else-if="Array.isArray(item)" :key="`list-${i2}`" class="items-list">
        <template v-for="el in item">
        <RouterLink v-if="el.type === 'internal'" :key="0" :to="el.to" :class="['link', { 'is-active': isSettingsActive(el) }]" exact-active-class="is-active" tabindex="-1">
          <UiPanelButton role="svg" :tag="el.tag ? t(`main.nav.${el.tag}`) : ''">
            <template #prefix>
              <UiIcon :name="el.icon" />
            </template>
            {{ t(el.label) }}
          </UiPanelButton>
        </RouterLink>
        <button v-else :key="1" type="button" class="link link--external" tabindex="-1" :disabled="!el.to" :title="!el.to ? 'Ссылка скоро появится' : undefined" @click="onExternalClick(el)">
          <UiPanelButton role="svg">
            <template #prefix>
              <UiSpinner v-if="el.handoff === 'deposit' && depositPending" :key="0" :size="16" tone="muted" />
              <UiIcon v-else :key="1" :name="el.icon" />
            </template>
            {{ t(el.label) }}
          </UiPanelButton>
        </button>
        </template>
      </div>
      </template>
    </div>
    <UiProfileButton :nickname="profile.user?.nickname ?? t('profile.account')" :avatar="profile.avatarSrc" :active="routeName.startsWith('profile')" @click="openProfile" />
  </nav>
</template>

<style scoped>
.sidenav  {
  width: 189px;
  flex-shrink: 0;
  background-color: var(--bg-secondary-color);
  border-right: 1px solid var(--white-100);
  display: flex;
  flex-direction: column;
}

.sidenav .logo  {
  padding: 0;
  border: 0;
  background: transparent;
  padding: 0;
  border: 0;
  background: transparent;
  width: calc(100% - 60px);
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  height: 60px;
  margin: 30px 30px 0 30px;
  cursor: pointer;
}

.sidenav .logo :deep(.svg-content)  {
  display: flex;
}

.sidenav .logo :deep(svg)  {
  display: block;
  width: 100%;
  height: 100%;
}

.sidenav .sidebar  {
  display: flex;
  flex-direction: column;
  padding: 0 30px;
}

.sidenav .sidebar .hr  {
  height: 1px;
  width: 100%;
  margin: 20px 0;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.1) 50%, rgba(255, 255, 255, 0) 100%);
}

.sidenav .sidebar .items-list  {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 15px;
}

.sidenav .sidebar .items-list .link--external  {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.sidenav .sidebar .items-list .link--external:disabled  {
  pointer-events: none;
}

.sidenav .sidebar .items-list .link.is-active .ui-panel-button  {
  color: var(--primary-color);
}

.sidenav .sidebar .items-list .link.is-active .ui-panel-button :deep(.ui-panel-button__prefix svg)  {
  color: var(--accent-color);
}

.sidenav .sidebar .items-list .ui-panel-button  {
  display: flex;
  align-items: center;
  flex-direction: row;
}

.sidenav .sidebar .items-list .ui-panel-button :deep(.ui-panel-button__prefix svg)  {
  width: 16px;
  height: 16px;
}

.sidenav .ui-profile-button  {
  margin-top: auto;
}
</style>
