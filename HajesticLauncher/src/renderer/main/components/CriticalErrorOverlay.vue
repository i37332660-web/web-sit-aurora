<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../../api/index";
import SVGComponent from "../../components/media/SVGComponent.vue";
import UiIcon from "../../components/ui/UiIcon.vue";
import { useFocusTrap } from "../../composables/useFocusTrap";
import { crashLinks } from "../../config/links";
import { useGameStore } from "../../stores/game";
import { useMasterlistStore } from "../../stores/masterlist";
import { useNotificationStore } from "../../stores/notifications";
import { useProjectStore } from "../../stores/project";
import { useSettingsStore } from "../../stores/settings";

const { t } = useI18n();
const trapRef = ref(null);
useFocusTrap(trapRef);
const api = useMainApi();
const gameStore = useGameStore();
const masterlist = useMasterlistStore();
const projectStore = useProjectStore();
const settings = useSettingsStore();
const notify = useNotificationStore();
const event = computed(() => gameStore.crashEvent);
const project = computed(() => projectStore.current ?? "majestic");
const projectName = computed(() => t(`crash.projectNames.${project.value}`));
const links = computed(() => crashLinks(projectStore.current));
const steps = computed(() => [
  t("crash.step1", { project: projectName.value }),
  t("crash.step2", { project: projectName.value }),
  t("crash.step3")
]);
async function copy(text) {
  try {
    await api.system.copyToClipboard(text);
    notify.success(t("crash.copied"));
  } catch {
    notify.error(t("crash.copyFailed"));
  }
}
async function openLocation(target) {
  const ok = await api.crash.openCrashLocation({ target });
  if (!ok) notify.error(t("crash.openFailed"));
}
function openExternal(url) {
  void api.system.openExternal(url);
}
function onRestart() {
  const server = masterlist.servers.find((s) => s.id === settings.lastVisitedServerId);
  gameStore.dismissCrash();
  if (!server) return;
  void gameStore.launch({
    serverId: server.id,
    serverIp: server.ip,
    serverName: server.name,
    serverBranch: server.branch === "" ? "release" : server.branch,
    serverIsTest: server.isTest
  });
}
</script>

<template>
  <Teleport to="body">
    <Transition name="crash-modal">
      <div v-if="event" :key="0" ref="trapRef" :class="['crash', project]">
        <div class="crash__backdrop" aria-hidden="true" />
        <div class="crash__panel" role="alertdialog" aria-modal="true">
          <SVGComponent class="crash__logo" :path="`icons/launcher/logos/${project}.svg`" scope="ASSET" eager="" />
          <main class="crash__main">
            <div class="crash__head">
              <SVGComponent class="crash__gears" path="icons/launcher/status/critical.svg" scope="ASSET" eager="" />
              <h1 class="crash__title">{{ t("crash.title") }}</h1>
            </div>
            <div class="crash__block">
              <p class="crash__steps-title">{{ t("crash.stepsTitle") }}</p>
              <div class="crash__steps">
                <div v-for="step in steps" :key="step" class="crash__step">
                  <span class="crash__bullet">•</span>
                  <span class="crash__step-text">{{ step }}</span>
                </div>
              </div>
            </div>
            <p class="crash__help">
              {{ t("crash.helpPrefix") + " " }}
              <a href="#" @click.prevent="openExternal(links.faq)">
                {{ t("crash.faqLink") }}
              </a>
              {{ " " + t("crash.helpMiddle") + " " }}
              <a href="#" @click.prevent="openExternal(links.support)">
                {{ t("crash.supportLink") }}
              </a>
            </p>
          </main>
          <footer class="crash__footer">
            <div class="crash__meta">
              <button type="button" class="crash__data" @click="copy(event.crashOffset)">
                <span class="crash__data-label">{{ t("crash.errorCode") }}</span>
                <span class="crash__data-value">{{ event.crashOffset }}</span>
                <UiIcon name="copy" class="crash__copy-icon" />
              </button>
              <button type="button" class="crash__data" @click="copy(event.eventId)">
                <span class="crash__data-label">{{ t("crash.crashId") }}</span>
                <span class="crash__data-value">{{ event.eventId }}</span>
                <UiIcon name="copy" class="crash__copy-icon" />
              </button>
              <div class="crash__links">
                <button type="button" @click="openLocation('logs')">
                  {{ t("crash.logsFolder") }}
                </button>
                <button type="button" @click="openLocation('gameFolder')">
                  {{ t("crash.gtaFolder") }}
                </button>
                <button type="button" @click="openLocation('reportFile')">
                  {{ t("crash.reportFile") }}
                </button>
              </div>
            </div>
            <div class="crash__actions">
              <button type="button" @click="gameStore.dismissCrash()">
                {{ t("crash.exit") }}
              </button>
              <button type="button" @click="onRestart">{{ t("crash.restart") }}</button>
            </div>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.crash  {
  position: fixed;
  inset: 0;
  z-index: 180;
}

.crash.ro  {
  --accent-color: var(--ro-accent-color);
  --accent-color-rgb: var(--ro-accent-color-rgb);
  --game-accent-color-rgb: var(--ro-game-accent-color-rgb);
}

.crash__backdrop  {
  position: absolute;
  inset: 0;
  background: linear-gradient(270deg, rgba(var(--game-accent-color-rgb), 0) 0.15%, rgba(var(--game-accent-color-rgb), 0.3) 79.91%), rgba(11, 11, 11, 0.8);
  backdrop-filter: blur(2.5px);
}

.crash__panel  {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: 0 50px 50px;
  box-sizing: border-box;
}

.crash__logo  {
  position: absolute;
  top: 20px;
  left: 20px;
  display: flex;
  align-items: center;
  width: 120px;
  height: 50px;
}

.crash__logo :deep(svg)  {
  display: block;
  max-width: 100%;
  max-height: 100%;
}

.crash__main  {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 555px;
}

.crash__head  {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 120px;
}

.crash__gears  {
  flex: 0 0 auto;
  width: 92px;
  height: 92px;
}

.crash__title  {
  width: 291px;
  margin: 0;
  font-size: 32px;
  font-weight: 800;
  line-height: 48px;
  text-transform: uppercase;
  color: #fff;
}

.crash__block  {
  margin-top: 36px;
}

.crash__steps-title  {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-700);
}

.crash__steps  {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 30px;
}

.crash__step  {
  display: flex;
  align-items: baseline;
}

.crash__bullet  {
  flex: 0 0 11px;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--accent-color);
}

.crash__step-text  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
}

.crash__help  {
  margin: 45px 0 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
  white-space: nowrap;
}

.crash__help a  {
  font-weight: 600;
  color: var(--white-700);
  border-radius: 3px;
  cursor: pointer;
  transition: color 0.2s ease;
}

.crash__help a:hover  {
  color: #fff;
}

.crash__footer  {
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
}

.crash__meta  {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.crash__data  {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
}

.crash__data + .crash__data  {
  margin-top: 10px;
}

.crash__data:hover .crash__copy-icon  {
  fill: var(--white-700);
}

.crash__data-label  {
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
}

.crash__data-value  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-700);
}

.crash__copy-icon  {
  width: 20px;
  height: 20px;
  fill: var(--white-300);
  transition: fill 0.2s ease;
}

.crash__links  {
  display: flex;
  flex-direction: row;
  gap: 15px;
  margin-top: 30px;
}

.crash__links button  {
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-700);
  cursor: pointer;
  transition: color 0.2s ease;
}

.crash__links button:hover  {
  color: #fff;
}

.crash__actions  {
  display: flex;
  flex-direction: row;
  gap: 10px;
}

.crash__actions button  {
  height: 50px;
  padding: 0 20px;
  border: none;
  border-radius: 8px;
  background-color: var(--surface-color);
  font-size: 13px;
  font-weight: 700;
  line-height: 19.5px;
  text-transform: uppercase;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.crash__actions button:hover  {
  background-color: var(--accent-color);
}

.crash-modal-enter-active,
.crash-modal-leave-active  {
  transition: opacity 0.3s ease-in-out;
}

.crash-modal-enter-active .crash__backdrop,
.crash-modal-enter-active .crash__panel,
.crash-modal-leave-active .crash__backdrop,
.crash-modal-leave-active .crash__panel  {
  transition: opacity 0.3s ease-in-out;
}

.crash-modal-enter-from .crash__backdrop,
.crash-modal-enter-from .crash__panel,
.crash-modal-leave-to .crash__backdrop,
.crash-modal-leave-to .crash__panel  {
  opacity: 0;
}
</style>
