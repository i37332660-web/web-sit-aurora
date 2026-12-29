<script setup>
import { computed, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { isInternalChannel } from "../../../../shared/env/releaseChannel";
import UiEmptyState from "../../../components/ui/UiEmptyState.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiOnlineBlock from "../../../components/ui/UiOnlineBlock.vue";
import UiServerRow from "../../../components/ui/UiServerRow.vue";
import UiServerRowSkeleton from "../../../components/ui/UiServerRowSkeleton.vue";
import { useGridFillCount } from "../../../composables/useGridFillCount";
import { useServerCategories } from "../../../composables/useServerCategories";
import { useAppStore } from "../../../stores/app";
import { useGameStore } from "../../../stores/game";
import { useMasterlistStore } from "../../../stores/masterlist";
import { useProjectStore } from "../../../stores/project";
import { useSettingsStore } from "../../../stores/settings";
import HomeGuideCard from "./HomeGuideCard.vue";
import HomeLatestUpdates from "./HomeLatestUpdates.vue";

const { t } = useI18n();
const projectStore = useProjectStore();
const masterlist = useMasterlistStore();
const appStore = useAppStore();
const settings = useSettingsStore();
const gameStore = useGameStore();
const categories = useServerCategories();
const scrollAreaRef = ref(null);
const phantomRowCount = useGridFillCount(scrollAreaRef, {
  minColWidth: 9999,
  rowHeight: 45,
  gap: 8
});
function isPlayable(server) {
  if (server.status === "online") return true;
  if (server.status === "tech-works") {
    return isInternalChannel(appStore.channel);
  }
  return false;
}
const categoryCount = computed(
  () => (categories.recommended.value.length ? 1 : 0) + (categories.lastVisited.value ? 1 : 0) + (categories.all.value.length ? 1 : 0)
);
const onlinePlayers = computed(
  () => categories.projectServers.value.reduce((sum, s) => sum + s.players, 0)
);
const onlineState = computed(() => {
  const list = categories.projectServers.value;
  if (list.some((s) => s.status === "online")) return "alive";
  if (list.some((s) => s.status === "tech-works")) return "technical";
  return "unavailable";
});
const errorMessage = computed(() => {
  const e2 = masterlist.lastError;
  if (!e2) return "";
  if (e2.code === "NETWORK") return t("main.home.errorNetwork");
  if (e2.code === "TIMEOUT") return t("main.home.errorTimeout");
  return t("main.home.errorGeneric");
});
const viewState = computed(() => {
  if (masterlist.loading || !masterlist.hasData && !masterlist.lastError) return "loading";
  if (categories.isEmpty.value) return "empty";
  return "content";
});

const fivemStatus = ref(null);
const fivemAddress = ref("");
const fivemBusy = ref(false);
const fivemMessage = ref("");
async function refreshFiveMStatus() {
  try {
    const status = await window.api.fivem.getStatus();
    fivemStatus.value = status;
    fivemAddress.value = status.serverAddress;
  } catch {
    fivemMessage.value = "Не удалось проверить FiveM.";
  }
}
onMounted(() => {
  void refreshFiveMStatus();
});
async function saveFiveMAddress() {
  const address = fivemAddress.value.trim();
  if (!address) {
    fivemMessage.value = "Введи публичный адрес сервера, например play.example.com:30120.";
    return false;
  }
  try {
    const result = await window.api.fivem.setServerAddress(address);
    fivemMessage.value = result.message;
    if (result.ok) await refreshFiveMStatus();
    return result.ok;
  } catch {
    fivemMessage.value = "Не удалось сохранить адрес сервера.";
    return false;
  }
}
async function onPlayAurora() {
  if (fivemBusy.value) return;
  if (!fivemStatus.value?.serverConfigured) {
    const saved = await saveFiveMAddress();
    if (!saved) return;
  }
  fivemBusy.value = true;
  fivemMessage.value = "";
  try {
    const result = await window.api.fivem.launch();
    const messages = {
      launched: "FiveM запускается. Подключаемся к Aurora RP.",
      "install-required": "Открыл официальный сайт FiveM. Установи клиент, затем нажми «Играть» ещё раз.",
      "needs-auth": "Сначала войди в свой аккаунт Aurora RP.",
      "needs-gta": "Не найдена подходящая GTA V Legacy. Укажи папку GTA V в настройках лаунчера.",
      "server-not-configured": "Укажи публичный адрес сервера Aurora RP.",
      busy: "Запуск FiveM уже выполняется.",
      "unsupported-platform": "Запуск FiveM доступен только в Windows.",
      failed: "Не удалось запустить FiveM. Проверь установку клиента."
    };
    fivemMessage.value = messages[result.status] || "Не удалось запустить FiveM.";
    await refreshFiveMStatus();
  } catch {
    fivemMessage.value = "Ошибка запуска FiveM. Подробности смотри в логах лаунчера.";
  } finally {
    fivemBusy.value = false;
  }
}

async function onPlay(server) {
  if (!isPlayable(server)) return;
  const started = await gameStore.launch({
    serverId: server.id,
    serverIp: server.ip,
    serverName: server.name,
    serverBranch: server.branch === "" ? "release" : server.branch,
    serverIsTest: server.isTest
  });
  if (started) settings.lastVisitedServerId = server.id;
}
</script>

<template>
  <div class="home-root">
    <main class="home">
      <section class="left">
        <div class="aurora-welcome">
          <div class="aurora-welcome__copy">
            <strong class="welcome-wordmark">AURORA <i>RP</i></strong>
            <span>Твой сервер. Твоя игра.</span>
          </div>
          <div class="aurora-welcome__actions">
            <div v-if="fivemStatus && !fivemStatus.serverConfigured" class="aurora-server-config">
              <input
                v-model="fivemAddress"
                class="aurora-server-config__input"
                type="text"
                maxlength="255"
                placeholder="Публичный IP или домен:30120"
                aria-label="Адрес сервера Aurora RP"
                @keyup.enter="saveFiveMAddress"
              />
              <button class="aurora-server-config__save" type="button" @click="saveFiveMAddress">Сохранить</button>
            </div>
            <button class="aurora-play-button" type="button" :disabled="fivemBusy" @click="onPlayAurora">
              {{ fivemBusy ? "ЗАПУСК..." : "ИГРАТЬ" }}
            </button>
            <span v-if="fivemMessage" class="aurora-fivem-message">{{ fivemMessage }}</span>
          </div>
        </div>
        <Transition name="project-swap" mode="out-in">
          <div ref="scrollAreaRef" :key="projectStore.current ?? 'none'" class="scroll-area">
            <Transition name="list-fade" mode="out-in">
              <div v-if="viewState === 'loading'" :key="'loading'" class="fill">
                <div class="rows">
                  <UiServerRowSkeleton v-for="n2 in phantomRowCount" :key="n2" />
                </div>
              </div>
              <div v-else-if="viewState === 'empty'" :key="'empty'" class="empty">
                <div class="rows">
                  <UiServerRowSkeleton v-for="n2 in phantomRowCount" :key="n2" phantom="" />
                </div>
                <UiEmptyState class="empty__overlay" :text="errorMessage || t('main.home.noServers')" />
              </div>
              <div v-else :key="'content'" class="content">
                <p v-if="errorMessage" :key="0" class="error">{{ errorMessage }}</p>
                <h2 v-if="categoryCount !== 1" :key="1" class="page-title">
                  {{ t("main.home.chooseServer") }}
                </h2>
                <section v-if="categories.recommended.value.length" :key="2" class="category">
                  <h3>
                    <span class="cat-icon"><UiIcon name="lightning" /></span>
                    {{ " " + t("main.home.categoryRecommended") }}
                  </h3>
                  <div class="rows">
                    <UiServerRow v-for="s in categories.recommended.value" :key="`r-${s.id}`" :server="s" variant="recommended" :playable="isPlayable(s)" @play="onPlay" />
                  </div>
                </section>
                <section v-if="categories.lastVisited.value" :key="3" class="category">
                  <h3>{{ t("main.home.categoryLastVisited") }}</h3>
                  <div class="rows">
                    <UiServerRow :server="categories.lastVisited.value" :playable="isPlayable(categories.lastVisited.value)" @play="onPlay" />
                  </div>
                </section>
                <section v-if="categories.all.value.length" :key="4" class="category">
                  <h3>{{ t("main.home.categoryAll") }}</h3>
                  <div class="rows">
                    <UiServerRow v-for="s in categories.all.value" :key="`a-${s.id}`" :server="s" :playable="isPlayable(s)" @play="onPlay" />
                  </div>
                </section>
              </div>
            </Transition>
          </div>
        </Transition>
      </section>
      <Transition name="project-swap" mode="out-in">
        <aside :key="projectStore.current ?? 'none'" class="right">
          <section class="block block--guide">
            <h3 class="block__title">{{ t("main.home.guide.title") }}</h3>
            <HomeGuideCard />
          </section>
          <section class="block block--updates">
            <h3 class="block__title">{{ t("main.home.updates.title") }}</h3>
            <HomeLatestUpdates />
          </section>
        </aside>
      </Transition>
    </main>
  </div>
</template>

<style scoped>
.aurora-welcome {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  min-height: 92px;
  padding: 14px 16px;
  border-radius: 10px;
  background: linear-gradient(90deg, rgba(104,213,255,.16), rgba(155,140,255,.04));
}
.aurora-welcome__copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  min-width: 0;
}
.aurora-welcome__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  min-width: 0;
}
.aurora-server-config {
  display: flex;
  gap: 5px;
}
.aurora-server-config__input {
  width: 190px;
  min-width: 0;
  padding: 7px 9px;
  color: #f4f8fc;
  background: rgba(5, 14, 24, .65);
  border: 1px solid rgba(104, 213, 255, .28);
  border-radius: 6px;
  outline: none;
  font-size: 11px;
}
.aurora-server-config__save,
.aurora-play-button {
  border: 0;
  border-radius: 7px;
  cursor: pointer;
  font-weight: 800;
}
.aurora-server-config__save {
  padding: 7px 9px;
  color: #d9f5ff;
  background: rgba(104, 213, 255, .18);
  font-size: 10px;
}
.aurora-play-button {
  min-width: 126px;
  padding: 10px 22px;
  color: #07131d;
  background: #68d5ff;
  box-shadow: 0 3px 14px rgba(104, 213, 255, .2);
  font-size: 12px;
  letter-spacing: .8px;
}
.aurora-play-button:disabled {
  cursor: wait;
  opacity: .65;
}
.aurora-fivem-message {
  max-width: 270px;
  color: var(--white-600);
  font-size: 10px;
  line-height: 1.35;
  text-align: right;
}

  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  min-height: 73px;
  padding: 15px;
  border-radius: 10px;
  background: linear-gradient(90deg, rgba(104,213,255,.16), rgba(155,140,255,.04));
}
.aurora-welcome .welcome-wordmark { font-family: ProximaNova, sans-serif; font-weight: 900; font-style: italic; font-size: 32px; line-height: 1.05; letter-spacing: -1.5px; color: #f4f8fc; text-shadow: 0 2px 12px rgba(104,213,255,.22); }
.aurora-welcome .welcome-wordmark i { font-style: inherit; color: #68d5ff; }
.aurora-welcome span { color: var(--white-600); font-size: 13px; }

.home-root  {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.project-swap-enter-active,
.project-swap-leave-active  {
  transition: opacity 280ms cubic-bezier(0.16, 1, 0.3, 1), transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

.project-swap-enter-from  {
  opacity: 0;
  transform: translateY(8px);
}

.project-swap-leave-to  {
  opacity: 0;
  transform: translateY(-8px);
}

.home  {
  display: grid;
  grid-template-columns: minmax(0, 378fr) minmax(0, 432fr);
  grid-template-rows: minmax(0, 1fr);
  grid-gap: 24px;
  width: 100%;
  height: 100%;
  padding: 30px;
  box-sizing: border-box;
}

.left  {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  min-height: 0;
}

.online  {
  flex: 0 0 auto;
}

.scroll-area  {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 12px 8px 30px 14px;
  margin: -12px 0 -30px -14px;
  overflow-y: auto;
  scrollbar-gutter: stable;
  mask-image: linear-gradient(180deg, transparent 0, #000 12px, #000 calc(100% - 30px), transparent 100%);
  scrollbar-gutter: stable;
}

.scroll-area::-webkit-scrollbar  {
  width: 2px;
}

.scroll-area::-webkit-scrollbar-thumb  {
  background: var(--surface-color);
  border-radius: 11px;
}

.scroll-area::-webkit-scrollbar-track  {
  background: var(--bg-secondary-color);
  border-radius: 11px;
}

.scroll-area::-webkit-scrollbar-track  {
  margin-top: 12px;
  margin-bottom: 30px;
}

.right  {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  min-height: 0;
  overflow: hidden;
}

.block  {
  display: flex;
  flex-direction: column;
  gap: 15px;
  min-height: 0;
}

.block--guide  {
  flex: 0 0 50%;
}

.block--updates  {
  flex: 1 1 0;
}

.block__title  {
  flex: 0 0 auto;
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  text-transform: uppercase;
  color: #fff;
}

.page-title  {
  margin: 0 0 15px;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-500);
}

.category  {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 24px;
}

.category:last-child  {
  margin-bottom: 0;
}

.category h3  {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  text-transform: uppercase;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: var(--white-500);
}

.category h3:has(.cat-icon)  {
  color: #fff;
}

.category .cat-icon  {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  background-color: var(--accent-color);
  border-radius: 50%;
  box-shadow: 0 0 12px var(--accent-color);
}

.category .cat-icon :deep(.ui-icon)  {
  width: 12px;
  height: 12px;
  min-width: 0;
  min-height: 0;
  fill: #fff;
}

.rows  {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fill  {
  height: calc(100% + 30px);
  margin-bottom: -30px;
  overflow: hidden;
}

.empty  {
  position: relative;
  height: calc(100% + 30px);
  margin-bottom: -30px;
  overflow: hidden;
}

.empty__overlay  {
  position: absolute;
  inset: 0;
}

.content  {
  display: flex;
  flex-direction: column;
}

.list-fade-enter-active,
.list-fade-leave-active  {
  transition: opacity 180ms ease;
}

.list-fade-enter-from,
.list-fade-leave-to  {
  opacity: 0;
}

.error  {
  margin: 0;
  padding: 10px 14px;
  background: rgba(239, 68, 68, 0.12);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 8px;
  color: #fca5a5;
  font-size: 12px;
}
</style>
