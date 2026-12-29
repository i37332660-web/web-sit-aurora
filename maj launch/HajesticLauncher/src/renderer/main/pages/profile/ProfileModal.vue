<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiImage from "../../../components/ui/UiImage.vue";
import UiSpinner from "../../../components/ui/UiSpinner.vue";
import { backgroundRoutePath } from "../../../composables/useBackgroundRoute";
import { useSiteHandoff } from "../../../composables/useSiteHandoff";
import { useNotificationStore } from "../../../stores/notifications";
import { useProfileStore } from "../../../stores/profile";
import SettingsShell from "../settings/SettingsShell.vue";
import AvatarModal from "./AvatarModal.vue";
import EndSessionModal from "./EndSessionModal.vue";

const TABS = [
  { name: "profile-security", icon: "lock", label: "profile.tabs.security" },
  { name: "profile-devices", icon: "devices", label: "profile.tabs.devices" },
  { name: "profile-history", icon: "history", label: "profile.tabs.history" }
];
const { t } = useI18n();
const router = useRouter();
const route = useRoute();
const profile = useProfileStore();
const notify = useNotificationStore();
const { pending: cabinetPending, open: openCabinet } = useSiteHandoff("cabinet");
void profile.refreshProfile();
const displayedName = ref(route.name);
function syncDisplayedTab() {
  displayedName.value = route.name;
}
const showActions = computed(() => displayedName.value === "profile-devices");
const scrollBody = computed(() => displayedName.value !== "profile-history");
const avatarUrl = computed(() => profile.avatarSrc);
const nickname = computed(() => profile.user?.nickname ?? t("profile.account"));
const avatarOpen = ref(false);
const endAllOpen = ref(false);
const loggingOut = ref(false);
function close() {
  void router.push(backgroundRoutePath());
}
function openStatistics() {
  void openCabinet();
}
function openAvatar() {
  avatarOpen.value = true;
}
async function onLogout() {
  if (loggingOut.value) return;
  loggingOut.value = true;
  try {
    await profile.logout();
  } catch (err) {
    console.error("logout failed", err);
    notify.error(t("profile.errors.generic"));
    loggingOut.value = false;
  }
}
</script>

<template>
  <SettingsShell :scroll-body="scrollBody" @close="close">
    <template #header>
      <button type="button" class="user-card" @click="openAvatar">
        <span class="user-card__avatar-wrap">
          <UiImage v-if="avatarUrl" :key="0" :src="avatarUrl" :alt="nickname" class="user-card__avatar" radius="50%" />
          <span v-else :key="1" class="user-card__avatar user-card__avatar--placeholder" aria-hidden="true">
            <UiIcon name="user" class="user-card__avatar-fallback" />
          </span>
          <span class="user-card__edit" aria-hidden="true">
            <UiIcon name="edit" />
          </span>
        </span>
        <div class="user-card__meta">
          <span class="user-card__nick">{{ nickname }}</span>
          <span class="user-card__sub">{{ t("profile.changeAvatar") }}</span>
        </div>
      </button>
    </template>
    <template #nav>
      <button type="button" class="settings-shell__tab" :disabled="cabinetPending" @click="openStatistics">
        <UiSpinner v-if="cabinetPending" :key="0" :size="16" tone="muted" />
        <UiIcon v-else :key="1" name="stats" />
        <span>{{ t("profile.tabs.statistics") }}</span>
        <UiIcon name="link" />
      </button>
      <div class="settings-shell__nav-divider" />
      <RouterLink v-for="tab in TABS" :key="tab.name" :to="{ name: tab.name }" replace="" class="settings-shell__tab" active-class="is-active">
        <UiIcon :name="tab.icon" />
        <span>{{ t(tab.label) }}</span>
      </RouterLink>
    </template>
    <template #footer>
      <button type="button" class="logout" :disabled="loggingOut" @click="onLogout">
        <span>{{ t("profile.logout") }}</span>
        <UiIcon name="logout" />
      </button>
    </template>
    <RouterView>
      <template #default="{ Component }">
        <Transition name="tab-fade" mode="out-in" @after-leave="syncDisplayedTab">
          <component :is="Component" />
        </Transition>
      </template>
    </RouterView>
    <AvatarModal :open="avatarOpen" @close="avatarOpen = false" />
    <EndSessionModal :open="endAllOpen" :session-id="null" @close="endAllOpen = false" />
    <template v-if="showActions" #actions>
      <button type="button" class="end-all" @click="endAllOpen = true">
        {{ t("profile.endAllSessions") }}
      </button>
    </template>
  </SettingsShell>
</template>

<style scoped>
.user-card  {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 8px;
  border: none;
  border-radius: 10px;
  background: var(--surface-color);
  cursor: pointer;
  text-align: left;
  transition: background-color 0.2s ease;
}

.user-card__avatar-wrap  {
  position: relative;
  flex: 0 0 auto;
  width: 35px;
  height: 35px;
}

.user-card__avatar  {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  overflow: hidden;
}

.user-card__avatar--placeholder  {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-secondary-color);
}

.user-card__avatar-fallback  {
  width: 20px;
  height: 20px;
  fill: var(--white-500);
}

.user-card__edit  {
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 2px solid var(--accent-color);
  background: rgba(11, 11, 11, 0.55);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.user-card__edit .ui-icon  {
  width: 16px;
  height: 16px;
  fill: var(--accent-color);
}

.user-card__meta  {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.user-card__nick  {
  font-size: 13px;
  font-weight: 500;
  line-height: 19.5px;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-card__sub  {
  font-size: 10px;
  font-weight: 500;
  line-height: 15px;
  color: var(--white-500);
  transition: color 0.2s ease;
}

.user-card:hover  {
  background: rgba(var(--accent-color-rgb), 0.2);
}

.user-card:hover .user-card__edit  {
  opacity: 1;
}

.user-card:hover .user-card__sub  {
  color: #fff;
}

.logout  {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 44px;
  padding: 5px 10px;
  border: none;
  border-radius: 8px;
  background: rgba(231, 24, 42, 0.1);
  color: var(--white-700);
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.logout .ui-icon  {
  width: 20px;
  height: 20px;
  fill: #e7182a;
}

.logout:hover:not(:disabled)  {
  background: rgba(231, 24, 42, 0.18);
}

.logout:disabled  {
  opacity: 0.6;
  cursor: not-allowed;
}

.end-all  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 44px;
  padding: 5px 10px;
  border: none;
  border-radius: 8px;
  background: rgba(231, 24, 42, 0.1);
  color: var(--white-700);
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.end-all:hover  {
  background: rgba(231, 24, 42, 0.18);
}
</style>
