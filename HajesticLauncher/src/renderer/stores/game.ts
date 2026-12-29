import { defineStore } from "pinia";
import { ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../api/index";
import { formatGb } from "../utils/format";
import { useGameFolderStore } from "./gameFolder";
import { useNotificationStore } from "./notifications";

export function gbOrUnknown(bytes) {
  return bytes === void 0 ? "?" : formatGb(bytes);
}

export const IN_FLIGHT_KINDS = /* @__PURE__ */ new Set([
  "preflight",
  "downloading",
  "preparingBackup",
  "serverConnect",
  "serverFiles",
  "patching",
  "running"
]);

export const useGameStore = defineStore("game", () => {
  const api = useMainApi();
  const notify = useNotificationStore();
  const { t } = useI18n();
  const state = ref({ kind: "idle" });
  const downloadProgress = ref(null);
  const crashEvent = ref(null);
  const devPreviewServer = ref(null);
  let sessionHadExit = false;
  api.game.getState().then((s) => {
    state.value = s;
  }).catch(() => {
  });
  api.game.onState((s) => {
    state.value = s;
  });
  api.downloads.onProgress((p) => {
    downloadProgress.value = p;
  });
  api.crash.onCrashUploaded((event) => {
    if (event.fresh || sessionHadExit) {
      crashEvent.value = event;
      return;
    }
    const idShort = event.eventId.slice(0, 8);
    const moduleHint = event.crashedModule.length > 0 ? ` (${event.crashedModule})` : "";
    notify.info(t("game.crashUploaded", { id: idShort }) + moduleHint);
  });
  function dismissCrash() {
    crashEvent.value = null;
  }
  const alivePromptOpen = ref(false);
  const alivePromptKind = ref("play");
  let alivePromptResolver = null;
  let pendingAlivePrompt = null;
  async function confirmKillIfAlive(kind) {
    let alive = false;
    try {
      alive = await api.game.isProcessAlive();
    } catch {
    }
    if (!alive) return true;
    return openAlivePrompt(kind);
  }
  function openAlivePrompt(kind) {
    if (pendingAlivePrompt !== null) return pendingAlivePrompt;
    alivePromptKind.value = kind;
    alivePromptOpen.value = true;
    pendingAlivePrompt = new Promise((resolve) => {
      alivePromptResolver = resolve;
    });
    return pendingAlivePrompt;
  }
  async function resolveAlivePrompt(ok) {
    alivePromptOpen.value = false;
    const resolve = alivePromptResolver;
    alivePromptResolver = null;
    pendingAlivePrompt = null;
    if (resolve === null) return;
    if (ok) {
      try {
        await api.game.killProcesses();
      } catch {
      }
    }
    resolve(ok);
  }
  const launchPending = ref(null);
  let launchSeq = 0;
  async function launch(input, opts) {
    if (launchPending.value !== null || IN_FLIGHT_KINDS.has(state.value.kind)) return false;
    const my = ++launchSeq;
    const stale = () => launchSeq !== my;
    launchPending.value = { serverId: input.serverId };
    try {
      const alivePromise = api.game.isProcessAlive().catch(() => false);
      const folderOk = await useGameFolderStore().ensureChosen();
      if (stale()) return false;
      if (!folderOk) {
        launchPending.value = null;
        return false;
      }
      if (await alivePromise) {
        if (stale()) return false;
        if (opts?.autoKillIfAlive === true) {
          await api.game.killProcesses().catch(() => void 0);
          if (stale()) return false;
        } else {
          const ok = await openAlivePrompt("play");
          if (stale()) return false;
          if (!ok) {
            launchPending.value = null;
            return false;
          }
        }
      }
    } catch {
      if (!stale()) {
        notify.error(t("game.errors.unknown"));
        launchPending.value = null;
      }
      return false;
    }
    if (stale()) return false;
    api.game.play(input).catch(() => {
      notify.error(t("game.errors.unknown"));
      if (launchSeq === my) launchPending.value = null;
    });
    return true;
  }
  function cancelLaunch() {
    launchSeq += 1;
    launchPending.value = null;
    void api.game.cancel();
  }
  watch(state, (next) => {
    if (next.kind === "exited") sessionHadExit = true;
    if (next.kind !== "idle") {
      launchPending.value = null;
    }
    if (next.kind !== "downloading") {
      downloadProgress.value = null;
    }
  });
  return {
    state,
    downloadProgress,
    crashEvent,
    devPreviewServer,
    dismissCrash,
    alivePromptOpen,
    alivePromptKind,
    confirmKillIfAlive,
    resolveAlivePrompt,
    launchPending,
    launch,
    cancelLaunch
  };
});
