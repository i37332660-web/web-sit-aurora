import { watchDebounced } from "@vueuse/core";
import { defineStore } from "pinia";
import { ref } from "vue";

export const PREFS_KEYS = {
  locale: "settings.locale",
  soundVolume: "settings.soundVolume",
  soundMuted: "settings.soundMuted",
  /** Закрывал ли юзер интро «что такое Majestic ID». */
  majesticIdInfoSeen: "settings.majesticIdInfoSeen",
  /**
   * При true main-процесс вызывает `app.disableHardwareAcceleration()` на
   * старте (читается в `src/main/index.ts` до app-ready). Переключение здесь
   * срабатывает только после перезапуска лаунчера.
   */
  disableHardwareAcceleration: "settings.disableHardwareAcceleration",
  /**
   * Последний сервер, на который юзер успешно зашёл. Питает категорию
   * «Заходили в последний раз» на главной. `null` — истории нет.
   */
  lastVisitedServerId: "settings.lastVisitedServerId",
  /** Показывать в списке на главной серверы с `showInLauncher: false` (например, MCL). */
  showHiddenServers: "settings.showHiddenServers",
  /** Сворачивать окно лаунчера после запуска игры. */
  hideAfterBootGame: "settings.hideAfterBootGame",
  /** Грузить пользовательские графические моды (ENB/ReShade) из `mods/graphics` при запуске. */
  enableModSupport: "settings.enableModSupport",
  /** Пропускать проверку совместимости версий для графических модов. */
  skipModVersionCheck: "settings.skipModVersionCheck",
  connectByIpHost: "settings.connectByIpHost",
  connectByIpPort: "settings.connectByIpPort",
  projectAutoSelected: "settings.projectAutoSelected"
};

export const DEFAULTS = {
  locale: "ru",
  soundVolume: 0.5,
  soundMuted: false,
  majesticIdInfoSeen: false,
  disableHardwareAcceleration: false,
  lastVisitedServerId: null,
  showHiddenServers: false,
  hideAfterBootGame: true,
  enableModSupport: false,
  skipModVersionCheck: false,
  connectByIpHost: "",
  connectByIpPort: "",
  projectAutoSelected: false
};

export const useSettingsStore = /* @__PURE__ */ defineStore("settings", () => {
  const locale = /* @__PURE__ */ ref(DEFAULTS.locale);
  const soundVolume = /* @__PURE__ */ ref(DEFAULTS.soundVolume);
  const soundMuted = /* @__PURE__ */ ref(DEFAULTS.soundMuted);
  const majesticIdInfoSeen = /* @__PURE__ */ ref(DEFAULTS.majesticIdInfoSeen);
  const disableHardwareAcceleration = /* @__PURE__ */ ref(DEFAULTS.disableHardwareAcceleration);
  const lastVisitedServerId = /* @__PURE__ */ ref(DEFAULTS.lastVisitedServerId);
  const showHiddenServers = /* @__PURE__ */ ref(DEFAULTS.showHiddenServers);
  const hideAfterBootGame = /* @__PURE__ */ ref(DEFAULTS.hideAfterBootGame);
  const enableModSupport = /* @__PURE__ */ ref(DEFAULTS.enableModSupport);
  const skipModVersionCheck = /* @__PURE__ */ ref(DEFAULTS.skipModVersionCheck);
  const connectByIpHost = /* @__PURE__ */ ref(DEFAULTS.connectByIpHost);
  const connectByIpPort = /* @__PURE__ */ ref(DEFAULTS.connectByIpPort);
  const projectAutoSelected = /* @__PURE__ */ ref(DEFAULTS.projectAutoSelected);
  const loaded = /* @__PURE__ */ ref(false);
  let loading = null;
  async function doLoad(storage) {
    const [
      l,
      sv,
      sm,
      seen,
      hwAccel,
      lastSrv,
      showHidden,
      hideBoot,
      modSupport,
      skipModVer,
      ipHost,
      ipPort,
      projAuto
    ] = await Promise.all([
      storage.getPref(PREFS_KEYS.locale, DEFAULTS.locale),
      storage.getPref(PREFS_KEYS.soundVolume, DEFAULTS.soundVolume),
      storage.getPref(PREFS_KEYS.soundMuted, DEFAULTS.soundMuted),
      storage.getPref(PREFS_KEYS.majesticIdInfoSeen, DEFAULTS.majesticIdInfoSeen),
      storage.getPref(
        PREFS_KEYS.disableHardwareAcceleration,
        DEFAULTS.disableHardwareAcceleration
      ),
      storage.getPref(PREFS_KEYS.lastVisitedServerId, DEFAULTS.lastVisitedServerId),
      storage.getPref(PREFS_KEYS.showHiddenServers, DEFAULTS.showHiddenServers),
      storage.getPref(PREFS_KEYS.hideAfterBootGame, DEFAULTS.hideAfterBootGame),
      storage.getPref(PREFS_KEYS.enableModSupport, DEFAULTS.enableModSupport),
      storage.getPref(PREFS_KEYS.skipModVersionCheck, DEFAULTS.skipModVersionCheck),
      storage.getPref(PREFS_KEYS.connectByIpHost, DEFAULTS.connectByIpHost),
      storage.getPref(PREFS_KEYS.connectByIpPort, DEFAULTS.connectByIpPort),
      storage.getPref(PREFS_KEYS.projectAutoSelected, DEFAULTS.projectAutoSelected)
    ]);
    locale.value = l;
    soundVolume.value = sv;
    soundMuted.value = sm;
    majesticIdInfoSeen.value = seen;
    disableHardwareAcceleration.value = hwAccel;
    lastVisitedServerId.value = lastSrv;
    showHiddenServers.value = showHidden;
    hideAfterBootGame.value = hideBoot;
    enableModSupport.value = modSupport;
    skipModVersionCheck.value = skipModVer;
    connectByIpHost.value = ipHost;
    connectByIpPort.value = ipPort;
    projectAutoSelected.value = projAuto;
    loaded.value = true;
    const persist = (source, key) => {
      watchDebounced(
        source,
        (v) => {
          void storage.setPref(key, v);
        },
        { debounce: 250 }
      );
    };
    persist(locale, PREFS_KEYS.locale);
    persist(soundVolume, PREFS_KEYS.soundVolume);
    persist(soundMuted, PREFS_KEYS.soundMuted);
    persist(majesticIdInfoSeen, PREFS_KEYS.majesticIdInfoSeen);
    persist(disableHardwareAcceleration, PREFS_KEYS.disableHardwareAcceleration);
    persist(lastVisitedServerId, PREFS_KEYS.lastVisitedServerId);
    persist(showHiddenServers, PREFS_KEYS.showHiddenServers);
    persist(hideAfterBootGame, PREFS_KEYS.hideAfterBootGame);
    persist(enableModSupport, PREFS_KEYS.enableModSupport);
    persist(skipModVersionCheck, PREFS_KEYS.skipModVersionCheck);
    persist(connectByIpHost, PREFS_KEYS.connectByIpHost);
    persist(connectByIpPort, PREFS_KEYS.connectByIpPort);
    persist(projectAutoSelected, PREFS_KEYS.projectAutoSelected);
  }
  function load(storage) {
    loading ??= doLoad(storage);
    return loading;
  }
  return {
    locale,
    soundVolume,
    soundMuted,
    majesticIdInfoSeen,
    disableHardwareAcceleration,
    lastVisitedServerId,
    showHiddenServers,
    hideAfterBootGame,
    enableModSupport,
    skipModVersionCheck,
    connectByIpHost,
    connectByIpPort,
    projectAutoSelected,
    loaded,
    load
  };
});
