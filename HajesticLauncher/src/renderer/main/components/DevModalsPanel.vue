<script setup>
import { nextTick, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import UiConfirmModal from "../../components/ui/UiConfirmModal.vue";
import { useGameStore } from "../../stores/game";
import { useGameFolderStore } from "../../stores/gameFolder";
import { useMasterlistStore } from "../../stores/masterlist";
import { useModsStore } from "../../stores/mods";
import { useProjectStore } from "../../stores/project";
import ChangeEmailModal from "../pages/profile/ChangeEmailModal.vue";
import ChangePasswordModal from "../pages/profile/ChangePasswordModal.vue";
import Disable2FAModal from "../pages/profile/Disable2FAModal.vue";
import Enable2FAModal from "../pages/profile/Enable2FAModal.vue";
import EndSessionModal from "../pages/profile/EndSessionModal.vue";
import ChangeGameDiskModal from "../pages/settings/ChangeGameDiskModal.vue";
import ChangeGtaPathModal from "../pages/settings/ChangeGtaPathModal.vue";

const GB = 1024 * 1024 * 1024;

const emit = defineEmits(["openNoGta", "closeNoGta"]);

const { t } = useI18n();
const router = useRouter();
const gameStore = useGameStore();
const gameFolder = useGameFolderStore();
const modsStore = useModsStore();
const masterlist = useMasterlistStore();
const project = useProjectStore();
const collapsed = ref(true);
const gtaPathOpen = ref(false);
const gameDiskOpen = ref(false);
const clearCacheOpen = ref(false);
const passwordOpen = ref(false);
const passwordPreview = ref(null);
const emailOpen = ref(false);
const enable2faOpen = ref(false);
const backupCodesOpen = ref(false);
const disable2faOpen = ref(false);
const endSessionOpen = ref(false);
const standalone = {
  gtaPath: gtaPathOpen,
  gameDisk: gameDiskOpen,
  clearCache: clearCacheOpen,
  password: passwordOpen,
  email: emailOpen,
  enable2fa: enable2faOpen,
  backupCodes: backupCodesOpen,
  disable2fa: disable2faOpen,
  endSession: endSessionOpen
};
const savedProject = ref(null);
function resetAll() {
  gameStore.alivePromptOpen = false;
  gameStore.state = { kind: "idle" };
  gameStore.downloadProgress = null;
  gameStore.crashEvent = null;
  gameStore.devPreviewServer = null;
  gameFolder.migrateModalOpen = false;
  gameFolder.migrating = false;
  gameFolder.migrateProgress = null;
  gameFolder.migratePlan = null;
  gameFolder.migrateTarget = null;
  modsStore.installing = null;
  modsStore.progress = null;
  for (const r of Object.values(standalone)) r.value = false;
  passwordPreview.value = null;
  emit("closeNoGta");
  if (savedProject.value !== null) {
    project.current = savedProject.value;
    savedProject.value = null;
  }
  if (router.currentRoute.value.path !== "/play") void router.push("/play");
}
function openStandalone(key) {
  resetAll();
  standalone[key].value = true;
}
async function openPassword(preview) {
  resetAll();
  await nextTick();
  passwordPreview.value = preview;
  passwordOpen.value = true;
}
function showNoGta() {
  resetAll();
  emit("openNoGta");
}
function showConnect() {
  resetAll();
  void router.push("/connect-by-ip");
}
function showProjectSelect() {
  resetAll();
  savedProject.value = project.current;
  project.current = null;
}
const MOCK_SERVER = {
  id: "dev",
  benefitId: "dev",
  name: "Seattle",
  ip: "127.0.0.1:7777",
  region: "ru",
  country: "US",
  branch: "release",
  players: 1234,
  status: "online",
  isTest: false,
  showInLauncher: true
};
function seedLaunchServer() {
  gameStore.devPreviewServer = masterlist.servers.find((s) => !s.isTest && s.showInLauncher) ?? MOCK_SERVER;
}
const MOCK_QR = "data:image/svg+xml," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 25 25' shape-rendering='crispEdges'><defs><pattern id='p' width='2' height='2' patternUnits='userSpaceOnUse'><rect width='1' height='1'/><rect x='1' y='1' width='1' height='1'/></pattern></defs><rect width='25' height='25' fill='#fff'/><rect x='9' y='9' width='7' height='7' fill='url(#p)'/><g fill='#000'><rect width='7' height='7'/><rect x='1' y='1' width='5' height='5' fill='#fff'/><rect x='2' y='2' width='3' height='3'/><rect x='18' width='7' height='7'/><rect x='19' y='1' width='5' height='5' fill='#fff'/><rect x='20' y='2' width='3' height='3'/><rect y='18' width='7' height='7'/><rect x='1' y='19' width='5' height='5' fill='#fff'/><rect x='2' y='20' width='3' height='3'/></g></svg>"
);
const MOCK_TOTP = {
  secret: "JBSWY3DPEHPK3PXP",
  qrCodeBase64: MOCK_QR,
  otpAuthUrl: "otpauth://totp/Majestic:dev?secret=JBSWY3DPEHPK3PXP&issuer=Majestic"
};
const MOCK_BACKUP_CODES = [
  "179419",
  "531250",
  "266314",
  "236624",
  "618101",
  "670089",
  "403250",
  "975224",
  "842818",
  "547477"
];
function launchProgress(verifying) {
  resetAll();
  seedLaunchServer();
  gameStore.downloadProgress = {
    bytesDownloaded: 4.2 * GB,
    bytesTotal: 12 * GB,
    fraction: 4.2 / 12,
    bytesPerSecond: verifying ? 0 : 40 * 1024 * 1024,
    etaSeconds: verifying ? null : 200,
    currentFileIndex: 12,
    totalFiles: 80,
    currentFilePath: "cache/dev/demo.resource",
    verifying
  };
  gameStore.state = { kind: "downloading", serverId: "dev" };
}
function launchPatching() {
  resetAll();
  seedLaunchServer();
  gameStore.state = { kind: "patching", serverId: "dev", phase: "injecting_dll" };
}
async function failed(reason) {
  resetAll();
  seedLaunchServer();
  gameStore.state = { kind: "idle" };
  await nextTick();
  gameStore.state = { kind: "failed", serverId: "dev", reason, message: "dev preview" };
}
async function failedDiskSpace() {
  resetAll();
  seedLaunchServer();
  gameStore.state = { kind: "idle" };
  await nextTick();
  gameStore.state = {
    kind: "failed",
    serverId: "dev",
    reason: "disk-space",
    message: "требуется ~118.7 ГБ, свободно 3.3 ГБ"
  };
}
function alive(kind) {
  resetAll();
  gameStore.alivePromptKind = kind;
  gameStore.alivePromptOpen = true;
}
function crash() {
  resetAll();
  gameStore.crashEvent = {
    eventId: "dev-preview-0000-0000",
    crashedModule: "nvwgf2umx.dll",
    serverName: "Majestic Empire",
    crashOffset: "0x00DEAD",
    fresh: true
  };
}
function migrateOffer(fits) {
  resetAll();
  gameFolder.migrating = false;
  gameFolder.migrateProgress = null;
  gameFolder.migrateTarget = "G:";
  gameFolder.migratePlan = {
    filesExist: true,
    totalBytes: 118.7 * GB,
    freeBytes: fits ? 200 * GB : 3.3 * GB,
    fits
  };
  gameFolder.migrateModalOpen = true;
}
function migrateProgress() {
  resetAll();
  gameFolder.migrateTarget = "G:";
  gameFolder.migratePlan = null;
  gameFolder.migrating = true;
  gameFolder.migrateProgress = {
    copiedBytes: 40.2 * GB,
    totalBytes: 118.7 * GB,
    fraction: 40.2 / 118.7,
    bytesPerSecond: 85 * 1024 * 1024
  };
  gameFolder.migrateModalOpen = true;
}
function modInstall() {
  resetAll();
  modsStore.installing = { id: "dev-mod", label: "Demo Mod" };
  modsStore.progress = {
    modId: "dev-mod",
    bytesDownloaded: 0.6 * GB,
    bytesTotal: 1 * GB,
    fraction: 0.6
  };
}
</script>

<template>
  <div class="dev-panel">
    <button type="button" class="dev-panel__head" tabindex="-1" @click="collapsed = !collapsed">
      {{ " DEV: модалки " + collapsed ? "▸" : "▾" }}
    </button>
    <div v-if="!collapsed" :key="0" class="dev-panel__body">
      <p class="dev-panel__group">Запуск</p>
      <button type="button" @click="launchProgress(false)">Скачивание файлов</button>
      <button type="button" @click="launchProgress(true)">Проверка файлов</button>
      <button type="button" @click="launchPatching()">Патчинг (спиннер)</button>
      <button type="button" @click="failed('no-install')">Ошибка: no-install</button>
      <button type="button" @click="failed('install-invalid')">
        Ошибка: install-invalid
      </button>
      <button type="button" @click="failed('gta-enhanced')">
        Ошибка: gta-enhanced
      </button>
      <button type="button" @click="failedDiskSpace()">Ошибка: disk-space</button>
      <button type="button" @click="failed('permissions-failed')">
         Ошибка: permissions-failed 
      </button>
      <button type="button" @click="alive('play')">Игра запущена (играть)</button>
      <button type="button" @click="alive('mods')">Игра запущена (моды)</button>
      <button type="button" @click="crash()">Краш-оверлей</button>
      <p class="dev-panel__group">Миграция</p>
      <button type="button" @click="migrateOffer(true)">Оффер (влезает)</button>
      <button type="button" @click="migrateOffer(false)">Оффер (не влезает)</button>
      <button type="button" @click="migrateProgress()">Прогресс</button>
      <p class="dev-panel__group">GTA и диск</p>
      <button type="button" @click="showNoGta()">GTA-онбординг</button>
      <button type="button" @click="openStandalone('gtaPath')">Путь к GTA</button>
      <button type="button" @click="openStandalone('gameDisk')">Выбор диска</button>
      <button type="button" @click="openStandalone('clearCache')">
        Очистка кэша (confirm)
      </button>
      <p class="dev-panel__group">Моды</p>
      <button type="button" @click="modInstall()">Установка мода</button>
      <p class="dev-panel__group">Профиль</p>
      <button type="button" @click="openPassword(null)">Смена пароля</button>
      <button type="button" @click="openPassword('email')">
        Подтверждение кодом (почта)
      </button>
      <button type="button" @click="openPassword('totp')">
        Подтверждение кодом (TOTP)
      </button>
      <button type="button" @click="openStandalone('email')">Смена почты</button>
      <button type="button" @click="openStandalone('enable2fa')">Включение 2FA</button>
      <button type="button" @click="openStandalone('backupCodes')">
        Резервные коды
      </button>
      <button type="button" @click="openStandalone('disable2fa')">
        Отключение 2FA
      </button>
      <button type="button" @click="openStandalone('endSession')">
        Завершение сессии
      </button>
      <p class="dev-panel__group">Роуты и гейты</p>
      <button type="button" @click="showConnect()">Подключение по IP</button>
      <button type="button" @click="showProjectSelect()">Выбор проекта</button>
      <button type="button" class="dev-panel__reset" @click="resetAll()">
        Сбросить всё
      </button>
    </div>
    <ChangeGtaPathModal :open="gtaPathOpen" @close="gtaPathOpen = false" />
    <ChangeGameDiskModal :open="gameDiskOpen" @close="gameDiskOpen = false" />
    <ChangePasswordModal :open="passwordOpen" :preview-confirm="passwordPreview" @close="passwordOpen = false" />
    <ChangeEmailModal :open="emailOpen" @close="emailOpen = false" />
    <Enable2FAModal :open="enable2faOpen" :mock-setup="MOCK_TOTP" @close="enable2faOpen = false" />
    <Enable2FAModal :open="backupCodesOpen" :mock-backup-codes="MOCK_BACKUP_CODES" @close="backupCodesOpen = false" />
    <Disable2FAModal :open="disable2faOpen" @close="disable2faOpen = false" />
    <EndSessionModal :open="endSessionOpen" session-id="dev-fake-device" @close="endSessionOpen = false" />
    <UiConfirmModal :open="clearCacheOpen" centered="" icon="warning" :title="t('settings.advanced.clearCache.confirm.title')" :message="t('settings.advanced.clearCache.confirm.message')" :confirm-label="t('settings.advanced.clearCache.confirm.confirm')" :cancel-label="t('settings.advanced.clearCache.confirm.cancel')" :theme="project.current ?? void 0" @confirm="clearCacheOpen = false" @cancel="clearCacheOpen = false" />
  </div>
</template>

<style scoped>
.dev-panel  {
  position: fixed;
  bottom: 12px;
  left: 12px;
  z-index: 200;
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 220px;
  padding: 6px;
  border: 1px solid var(--white-100);
  border-radius: 8px;
  background: rgba(11, 11, 11, 0.92);
}

.dev-panel__head  {
  padding: 4px 8px;
  border: 0;
  border-radius: 4px;
  background: none;
  color: var(--accent-color);
  font-size: 11px;
  font-weight: 700;
  text-align: left;
  text-transform: uppercase;
  cursor: pointer;
}

.dev-panel__body  {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 60vh;
  overflow-y: auto;
}

.dev-panel__body button:focus-visible  {
  outline-offset: -2px;
}

.dev-panel__group  {
  margin: 6px 0 0;
  padding: 0 8px;
  font-size: 10px;
  font-weight: 700;
  color: var(--white-500);
  text-transform: uppercase;
}

.dev-panel button:not(.dev-panel__head)  {
  padding: 3px 8px;
  border: 0;
  border-radius: 4px;
  background: var(--surface-color);
  color: #fff;
  font-size: 11px;
  text-align: left;
  cursor: pointer;
}

.dev-panel button:not(.dev-panel__head):hover  {
  background: var(--accent-color);
}

.dev-panel__reset  {
  margin-top: 6px;
  font-weight: 700;
}
</style>
