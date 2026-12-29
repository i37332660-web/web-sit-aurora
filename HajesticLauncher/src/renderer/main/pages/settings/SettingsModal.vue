<script setup>
import { computed, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { useMainApi } from "../../../api/index";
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
const api = useMainApi();
const isOwner = ref(false);
const tabs = computed(() => isOwner.value
  ? [...BASE_TABS, { name: "settings-developer", icon: "code", label: "settings.tabs.developer" }]
  : BASE_TABS
);
onMounted(async () => {
  try {
    const user = await api.auth.getCurrentUser();
    isOwner.value = String(user?.id ?? "") === "3690f5c4-90f4-4587-849d-4bd2e98e29b2";
  } catch {
    isOwner.value = false;
  }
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
