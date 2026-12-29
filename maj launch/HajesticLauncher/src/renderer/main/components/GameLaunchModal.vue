<script setup>
import { useElementSize } from "@vueuse/core";
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import SVGComponent from "../../components/media/SVGComponent.vue";
import UiDownloadStats from "../../components/ui/UiDownloadStats.vue";
import UiIcon from "../../components/ui/UiIcon.vue";
import UiProgressBar from "../../components/ui/UiProgressBar.vue";
import UiSpinner from "../../components/ui/UiSpinner.vue";
import { useFocusTrap } from "../../composables/useFocusTrap";
import { useProjectName } from "../../composables/useProjectName";
import { useGameStore } from "../../stores/game";
import { useMasterlistStore } from "../../stores/masterlist";
import { useProjectStore } from "../../stores/project";
import { serverColor } from "../../utils/serverColor";
import ChangeGtaPathModal from "../pages/settings/ChangeGtaPathModal.vue";

const i18n = useI18n();
const t = i18n.t.bind(i18n);
const tm = i18n.tm.bind(i18n);
const gameStore = useGameStore();
const trapRef = ref(null);
useFocusTrap(trapRef);
const masterlist = useMasterlistStore();
const projectStore = useProjectStore();
const projectName = useProjectName();
const PROGRESS_KINDS = [
  "preflight",
  "downloading",
  "serverFiles",
  "preparingBackup",
  "serverConnect",
  "patching"
];
const state = computed(() => gameStore.state);
const progress = computed(() => gameStore.downloadProgress);
const isError = computed(() => state.value.kind === "failed");
const view = computed(() => isError.value ? "error" : "progress");
const viewRef = ref(null);
const { height: viewHeight } = useElementSize(viewRef);
const lastViewHeight = ref(0);
watch(viewHeight, (h2) => {
  if (h2 > 0) lastViewHeight.value = h2;
});
const viewportStyle = computed(() => {
  const h2 = viewHeight.value > 0 ? viewHeight.value : lastViewHeight.value;
  return h2 > 0 ? { height: `${h2.toString()}px` } : { height: "auto" };
});
const dismissed = ref(false);
watch(
  () => state.value.kind,
  (k) => {
    if (k !== "failed") dismissed.value = false;
  }
);
const visible = computed(() => {
  const k = state.value.kind;
  if (k === "failed") return !dismissed.value;
  return PROGRESS_KINDS.includes(k) || gameStore.launchPending !== null;
});
const server = computed(() => {
  const s = state.value;
  const id = "serverId" in s ? s.serverId : gameStore.launchPending?.serverId ?? null;
  const found = id ? masterlist.servers.find((row) => row.id === id) ?? null : null;
  return found ?? gameStore.devPreviewServer;
});
const serverName = computed(() => server.value?.name ?? "");
const slug = computed(() => {
  const s = server.value;
  if (!s || s.isTest) return null;
  return s.name.toLowerCase().split(" ").join("_");
});
const iconPath = computed(
  () => slug.value ? `icons/launcher/server-icons/${slug.value}.svg` : null
);
const cardAccent = computed(
  () => slug.value ? serverColor(slug.value) : void 0
);
const cardStyle = computed(
  () => !isError.value && cardAccent.value !== void 0 ? { "--server-color": cardAccent.value } : {}
);
const PATCHING_PHASE_TEXT = {
  checking_processes: "patchingLoadClient",
  validating_platform: "patchingLoadClient",
  starting_game: "patchingLoadClient",
  injecting_launcher: "patchingLoadClient",
  waiting_for_process: "patchingWaitWindow",
  injecting_dll: "patchingWaitWindow",
  waiting_for_window: "patchingWaitWindow",
  validating_mods: "patchingProcessData"
};
const statusText = computed(() => {
  const s = state.value;
  const k = s.kind;
  if (k === "idle" || k === "preflight") return t("game.phases.preflight");
  if (k === "running" || k === "exited" || k === "failed") {
    return "";
  }
  if ((k === "downloading" || k === "serverFiles") && progress.value?.verifying === true) {
    return t("game.phases.verifying");
  }
  if (s.kind === "patching") {
    return t(`game.phases.${PATCHING_PHASE_TEXT[s.phase]}`);
  }
  return t(`game.phases.${k}`);
});
const indicator = computed(() => {
  const k = state.value.kind;
  if (k === "patching") return "spinner";
  if (k === "downloading" || k === "serverFiles") return "bar";
  return "indeterminate";
});
const barFraction = computed(() => progress.value?.fraction ?? 0);
const reasonText = computed(() => {
  const s = state.value;
  if (s.kind !== "failed") return "";
  return t(`game.errors.${s.reason}`, { project: projectName.value });
});
const detailText = computed(() => {
  const s = state.value;
  return s.kind === "failed" && s.reason === "disk-space" ? s.message : "";
});
const solutions = computed(() => {
  const s = state.value;
  if (s.kind !== "failed") return [];
  const raw = tm(`game.launchError.solutions.${s.reason}`);
  if (!Array.isArray(raw)) return [];
  return raw.map(
    (_2, i2) => t(`game.launchError.solutions.${s.reason}.${i2.toString()}`, { project: projectName.value })
  );
});
const PATH_REASONS = /* @__PURE__ */ new Set(["no-install", "install-invalid", "gta-enhanced"]);
const showChoosePath = computed(() => {
  const s = state.value;
  return s.kind === "failed" && PATH_REASONS.has(s.reason);
});
const pathModalOpen = ref(false);
function onCancel() {
  gameStore.cancelLaunch();
}
function onClose() {
  dismissed.value = true;
}
</script>

<template>
  <Teleport to="body">
    <Transition name="game-modal">
      <div v-if="visible" :key="0" ref="trapRef" :class="['overlay', projectStore.current ?? void 0]">
        <div class="backdrop" aria-hidden="true" />
        <div class="card" role="dialog" aria-modal="true" :style="cardStyle">
          <div class="card__viewport" :style="viewportStyle">
            <Transition name="modal-content" mode="out-in">
              <div :key="view" ref="viewRef" class="card__view">
                <template v-if="isError">
                <UiIcon name="warning" class="fault-icon" />
                <div class="head">
                  <p class="head__title">{{ t("game.launchError.title") }}</p>
                  <p class="head__reason">{{ reasonText }}</p>
                  <p v-if="detailText" :key="0" class="head__detail">{{ detailText }}</p>
                </div>
                <div v-if="solutions.length" :key="0" class="solutions">
                  <p class="solutions__title">
                    {{ t("game.launchError.solutionsTitle") }}
                  </p>
                  <ol class="solutions__list">
                    <li v-for="(item, i2) in solutions" :key="i2">{{ item }}</li>
                  </ol>
                </div>
                <button v-if="showChoosePath" :key="1" type="button" class="action action--accent" @click="pathModalOpen = true">
                  {{ t("game.launchError.actions.choosePath") }}
                </button>
                <button type="button" class="action" @click="onClose">
                  {{ t("game.launchError.close") }}
                </button>
                </template>
                <template v-else>
                <div class="server">
                  <SVGComponent v-if="iconPath" :key="0" class="server__ghost" :path="iconPath" scope="ASSET" aria-hidden="true" />
                  <SVGComponent v-if="iconPath" :key="1" class="server__icon" :path="iconPath" scope="ASSET" />
                  <p class="server__name">{{ serverName }}</p>
                </div>
                <div class="info">
                  <p class="info__status">{{ statusText }}</p>
                  <UiSpinner v-if="indicator === 'spinner'" :key="0" class="info__spinner" :size="42" />
                  <template v-else>
                  <UiProgressBar :fraction="indicator === 'bar' ? barFraction : null" />
                  <UiDownloadStats v-if="indicator === 'bar' && progress && progress.verifying !== true" :key="0" :downloaded="progress.bytesDownloaded" :total="progress.bytesTotal" :speed="progress.bytesPerSecond" />
                  <p v-else :key="1" class="info__wait">
                    {{ t("game.progress.waitPlease") }}
                  </p>
                  </template>
                </div>
                <button type="button" class="action" @click="onCancel">
                  {{ t("common.buttons.cancel") }}
                </button>
                </template>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
  <ChangeGtaPathModal :open="pathModalOpen" @close="pathModalOpen = false" />
</template>

<style scoped>
.overlay  {
  position: fixed;
  inset: 0;
  z-index: 120;
  display: grid;
  place-items: center;
}

.overlay.ro  {
  --accent-color: var(--ro-accent-color);
  --accent-color-rgb: var(--ro-accent-color-rgb);
}

.backdrop  {
  position: absolute;
  inset: 0;
  background: rgba(11, 11, 11, 0.55);
  backdrop-filter: blur(8px);
}

.card  {
  --server-color: var(--accent-color);
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: 300px;
  padding: 24px;
  border: 1px solid var(--white-100);
  border-radius: 10px;
  overflow: hidden;
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--server-color) 8%, transparent), transparent 80%), linear-gradient(var(--bg-primary-color), var(--bg-primary-color));
}

.card__viewport  {
  position: relative;
  box-sizing: content-box;
  width: 100%;
  padding-top: 32px;
  margin-top: -32px;
  overflow: clip;
  transition: height 0.25s ease;
}

.card__view  {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
}

.modal-content-enter-active,
.modal-content-leave-active  {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.modal-content-enter-from,
.modal-content-leave-to  {
  opacity: 0;
  transform: scale(0.96);
}

.server  {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding-top: 10px;
}

.server__ghost  {
  position: absolute;
  top: -32px;
  left: 50%;
  width: 160px;
  height: 160px;
  transform: translateX(-50%);
  opacity: 0.06;
  pointer-events: none;
}

.server__ghost :deep(svg)  {
  display: block;
  width: 100%;
  height: 100%;
  color: var(--server-color);
}

.server__icon  {
  position: relative;
  width: 70px;
  height: 70px;
}

.server__icon :deep(svg)  {
  display: block;
  width: 100%;
  height: 100%;
  color: var(--server-color);
}

.server__name  {
  position: relative;
  margin: 0;
  text-transform: uppercase;
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #fff;
  text-align: center;
}

.info  {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  width: 100%;
}

.info__status  {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-700);
  text-align: center;
}

.info__spinner  {
  margin: 2px 0;
}

.info__wait  {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-700);
  text-align: center;
}

.fault-icon  {
  width: 70px;
  height: 70px;
  fill: var(--accent-color);
}

.head  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
  text-align: center;
}

.head__title  {
  margin: 0;
  text-transform: uppercase;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: #fff;
}

.head__reason  {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
}

.head__detail  {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 19.5px;
  color: var(--white-400);
}

.solutions  {
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
  text-align: center;
}

.solutions__title  {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
}

.solutions__list  {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style-position: inside;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
}

.action  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 50px;
  padding: 0 10px;
  border: 0;
  border-radius: 8px;
  background-color: var(--surface-color);
  color: #fff;
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.action + .action  {
  margin-top: -10px;
}

.action:hover  {
  background-color: var(--accent-color);
}

.action--accent  {
  background-color: var(--accent-color);
}

.action--accent:hover  {
  filter: brightness(1.08);
}

.game-modal-enter-active,
.game-modal-leave-active  {
  transition: opacity 0.3s ease-in-out;
}

.game-modal-enter-active .backdrop,
.game-modal-enter-active .card,
.game-modal-leave-active .backdrop,
.game-modal-leave-active .card  {
  transition: opacity 0.3s ease-in-out;
}

.game-modal-enter-from .backdrop,
.game-modal-enter-from .card,
.game-modal-leave-to .backdrop,
.game-modal-leave-to .card  {
  opacity: 0;
}
</style>
