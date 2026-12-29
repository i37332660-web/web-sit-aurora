import { onBeforeUnmount, onMounted, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../api/index";
import { useGameStore } from "../stores/game";
import { useMasterlistStore } from "../stores/masterlist";
import { useNotificationStore } from "../stores/notifications";
import { useSettingsStore } from "../stores/settings";

export const BUSY_KINDS = /* @__PURE__ */ new Set([
  "preflight",
  "downloading",
  "preparingBackup",
  "serverConnect",
  "serverFiles",
  "patching",
  "running"
]);

export const GAME_EXIT_TIMEOUT_MS = 15e3;

export function useDeepLinkJoin() {
  const api = useMainApi();
  const { t } = useI18n();
  const gameStore = useGameStore();
  const masterlist = useMasterlistStore();
  const settings = useSettingsStore();
  const notify = useNotificationStore();
  let unsubscribe = null;
  let disposed = false;
  const isDisposed = () => disposed;
  function waitForGameIdle() {
    if (!BUSY_KINDS.has(gameStore.state.kind)) return Promise.resolve();
    return new Promise((resolve) => {
      const stop = watch(
        () => gameStore.state.kind,
        (kind) => {
          if (BUSY_KINDS.has(kind)) return;
          clearTimeout(timer);
          stop();
          resolve();
        }
      );
      const timer = setTimeout(() => {
        stop();
        resolve();
      }, GAME_EXIT_TIMEOUT_MS);
    });
  }
  async function handleJoin(serverId) {
    if (!masterlist.hasData) await masterlist.refresh();
    if (isDisposed()) return;
    const server = masterlist.servers.find((s) => s.id === serverId);
    if (!server) {
      notify.error(t("main.deepLink.serverNotFound"));
      return;
    }
    await waitForGameIdle();
    if (isDisposed()) return;
    const started = await gameStore.launch(
      {
        serverId: server.id,
        serverIp: server.ip,
        serverName: server.name,
        serverBranch: server.branch === "" ? "release" : server.branch,
        serverIsTest: server.isTest
      },
      { autoKillIfAlive: true }
    );
    if (started) settings.lastVisitedServerId = server.id;
  }
  onMounted(() => {
    unsubscribe = api.protocol.onJoin(({ serverId }) => {
      void handleJoin(serverId);
    });
    void api.protocol.consumePendingJoin().then((pending) => {
      if (pending !== null && !isDisposed()) void handleJoin(pending);
    });
  });
  onBeforeUnmount(() => {
    disposed = true;
    unsubscribe?.();
  });
}
