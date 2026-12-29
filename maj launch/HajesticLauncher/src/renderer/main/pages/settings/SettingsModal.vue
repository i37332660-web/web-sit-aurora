<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { isInternalChannel } from "../../../../shared/env/releaseChannel";
import UiIcon from "../../../components/ui/UiIcon.vue";
import { backgroundRoutePath } from "../../../composables/useBackgroundRoute";
import { useAppStore } from "../../../stores/app";
import SettingsShell from "./SettingsShell.vue";

const BASE_TABS = [
  { name: "settings-general", icon: "stats", label: "settings.tabs.general" },
  { name: "settings-advanced", icon: "additional", label: "settings.tabs.advanced" },
  { name: "settings-mods", icon: "mods", label: "settings.tabs.mods" }
];
const { t } = useI18n();
const router = useRouter();
const appStore = useAppStore();
const tabs = computed(() => {
  if (isInternalChannel(appStore.channel)) {
    return [
      ...BASE_TABS,
      { name: "settings-developer", icon: "code", label: "settings.tabs.developer" }
    ];
  }
  return BASE_TABS;
});
function close() {
  void router.push(backgroundRoutePath());
}
</script>

<template>
  <SettingsShell @close="close">
    <template #header>
      <div class="brand">
        <UiIcon name="settings" class="brand__gear" />
        <span>{{ t("settings.title") }}</span>
      </div>
    </template>
    <template #nav>
      <RouterLink v-for="tab in tabs" :key="tab.name" :to="{ name: tab.name }" replace="" class="settings-shell__tab" active-class="is-active">
        <UiIcon :name="tab.icon" />
        <span>{{ t(tab.label) }}</span>
      </RouterLink>
    </template>
    <template #footer>
      <span class="version">
        {{ t("settings.version", { version: appStore.version }) }}
      </span>
    </template>
    <RouterView>
      <template #default="{ Component }">
        <Transition name="tab-fade" mode="out-in"><component :is="Component" /></Transition>
      </template>
    </RouterView>
  </SettingsShell>
</template>

<style scoped>
.brand  {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
}

.brand__gear  {
  width: 18px;
  height: 18px;
  fill: var(--accent-color);
}

.version  {
  color: var(--white-100);
  font-size: 12px;
  font-weight: 500;
}
</style>
