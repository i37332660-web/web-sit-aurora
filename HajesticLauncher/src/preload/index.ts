import { contextBridge } from "electron";
import {
  APP_CHANNELS,
  AUTH_CHANNELS,
  CRASH_CHANNELS,
  DEVELOPER_CHANNELS,
  DOWNLOADS_CHANNELS,
  GAME_CHANNELS,
  FIVEM_CHANNELS,
  GAME_FOLDER_CHANNELS,
  GAME_INSTALL_CHANNELS,
  MAINTENANCE_CHANNELS,
  MASTERLIST_CHANNELS,
  MODS_CHANNELS,
  NEWS_CHANNELS,
  PROJECT_CHANNELS,
  PROTOCOL_CHANNELS,
  STORAGE_CHANNELS,
  SYSTEM_CHANNELS,
  UPDATER_CHANNELS
} from "../shared/ipc/channels";
import { invokeIpc, subscribeIpc } from "./ipc";

const api = {
  app: {
    getVersion: () => invokeIpc(APP_CHANNELS.getVersion),
    getReleaseChannel: () => invokeIpc(APP_CHANNELS.getReleaseChannel),
    quit: () => invokeIpc(APP_CHANNELS.quit),
    minimize: () => invokeIpc(APP_CHANNELS.minimize),
    maximize: () => invokeIpc(APP_CHANNELS.maximize),
    isMaximized: () => invokeIpc(APP_CHANNELS.isMaximized)
  },
  system: {
    openExternal: (url) => invokeIpc(SYSTEM_CHANNELS.openExternal, { url }),
    copyToClipboard: (text) => invokeIpc(SYSTEM_CHANNELS.copyToClipboard, { text }),
    getRegion: () => invokeIpc(SYSTEM_CHANNELS.getRegion),
    setRegion: (region) => invokeIpc(SYSTEM_CHANNELS.setRegion, { region }),
    onRegion: (cb) => subscribeIpc(SYSTEM_CHANNELS.onRegion, cb),
    openUserFolder: (folder) => invokeIpc(SYSTEM_CHANNELS.openUserFolder, { folder }),
    chooseDirectory: (defaultPath) => invokeIpc(
      SYSTEM_CHANNELS.chooseDirectory,
      defaultPath !== void 0 ? { defaultPath } : void 0
    )
  },
  storage: {
    getPref: (key, defaultValue) => invokeIpc(STORAGE_CHANNELS.getPref, { key, defaultValue }),
    setPref: (key, value) => invokeIpc(STORAGE_CHANNELS.setPref, { key, value }),
    hasPref: (key) => invokeIpc(STORAGE_CHANNELS.hasPref, { key }),
    deletePref: (key) => invokeIpc(STORAGE_CHANNELS.deletePref, { key })
  },
  auth: {
    logout: () => invokeIpc(AUTH_CHANNELS.logout),
    login: (payload) => invokeIpc(AUTH_CHANNELS.login, payload),
    confirm2FA: (payload) => invokeIpc(AUTH_CHANNELS.confirm2fa, payload),
    cancelTwoFa: () => invokeIpc(AUTH_CHANNELS.cancel2fa),
    register: (payload) => invokeIpc(AUTH_CHANNELS.register, payload),
    registerCheckAvailability: (input) => invokeIpc(AUTH_CHANNELS.registerCheckAvailability, input),
    registerConfirmEmail: (payload) => invokeIpc(AUTH_CHANNELS.registerConfirmEmail, payload),
    registerResendEmailCode: () => invokeIpc(AUTH_CHANNELS.registerResendEmailCode),
    loginResendCode: () => invokeIpc(AUTH_CHANNELS.loginResendCode),
    requestPasswordReset: (payload) => invokeIpc(AUTH_CHANNELS.requestPasswordReset, payload),
    confirmPasswordReset: (payload) => invokeIpc(AUTH_CHANNELS.confirmPasswordReset, payload),
    getCurrentUser: () => invokeIpc(AUTH_CHANNELS.getCurrentUser),
    getAuthState: () => invokeIpc(AUTH_CHANNELS.getAuthState),
    getCaptchaType: (action) => invokeIpc(AUTH_CHANNELS.getCaptchaType, { action }),
    changeEmailRequest: (payload) => invokeIpc(AUTH_CHANNELS.changeEmailRequest, payload),
    changeEmailConfirm: (payload) => invokeIpc(AUTH_CHANNELS.changeEmailConfirm, payload),
    requestPasswordChange: () => invokeIpc(AUTH_CHANNELS.requestPasswordChange),
    confirmPasswordChange: (payload) => invokeIpc(AUTH_CHANNELS.confirmPasswordChange, payload),
    totpEnable: () => invokeIpc(AUTH_CHANNELS.totpEnable),
    totpConfirm: (payload) => invokeIpc(AUTH_CHANNELS.totpConfirm, payload),
    totpDisable: (payload) => invokeIpc(AUTH_CHANNELS.totpDisable, payload),
    getSessions: () => invokeIpc(AUTH_CHANNELS.sessions),
    deleteSession: (payload) => invokeIpc(AUTH_CHANNELS.sessionDelete, payload),
    deleteOtherSessions: () => invokeIpc(AUTH_CHANNELS.sessionsDeleteOthers),
    getLoginHistory: (payload) => invokeIpc(AUTH_CHANNELS.loginHistory, payload),
    uploadAvatar: (image) => invokeIpc(AUTH_CHANNELS.uploadAvatar, { image }),
    createHandoff: (payload) => invokeIpc(AUTH_CHANNELS.handoffCreate, payload),
    onAuthState: (cb) => subscribeIpc(AUTH_CHANNELS.onAuthState, cb)
  },
  updater: {
    getState: () => invokeIpc(UPDATER_CHANNELS.getState),
    checkNow: () => invokeIpc(UPDATER_CHANNELS.checkNow),
    startInstall: () => invokeIpc(UPDATER_CHANNELS.startInstall),
    onState: (cb) => subscribeIpc(UPDATER_CHANNELS.onState, cb)
  },
  project: {
    get: () => invokeIpc(PROJECT_CHANNELS.get),
    set: (project) => invokeIpc(PROJECT_CHANNELS.set, { project }),
    onChange: (cb) => subscribeIpc(PROJECT_CHANNELS.onChange, cb)
  },
  protocol: {
    consumePendingJoin: () => invokeIpc(PROTOCOL_CHANNELS.consumePendingJoin),
    onJoin: (cb) => subscribeIpc(PROTOCOL_CHANNELS.onJoin, cb)
  },
  masterlist: {
    getSnapshot: () => invokeIpc(MASTERLIST_CHANNELS.getSnapshot),
    refresh: () => invokeIpc(MASTERLIST_CHANNELS.refresh),
    onSnapshot: (cb) => subscribeIpc(MASTERLIST_CHANNELS.onSnapshot, cb)
  },
  news: {
    list: (query) => invokeIpc(NEWS_CHANNELS.list, query),
    get: (id) => invokeIpc(NEWS_CHANNELS.get, { id }),
    setLike: (id, liked) => invokeIpc(NEWS_CHANNELS.setLike, { id, liked })
  },
  gameInstall: {
    detect: () => invokeIpc(GAME_INSTALL_CHANNELS.detect),
    validate: (path) => invokeIpc(GAME_INSTALL_CHANNELS.validate, { path }),
    setPath: (input) => invokeIpc(GAME_INSTALL_CHANNELS.setPath, input),
    get: () => invokeIpc(GAME_INSTALL_CHANNELS.get),
    clear: () => invokeIpc(GAME_INSTALL_CHANNELS.clear),
    onChange: (cb) => subscribeIpc(GAME_INSTALL_CHANNELS.onChange, cb)
  },
  downloads: {
    start: (input) => invokeIpc(DOWNLOADS_CHANNELS.start, input),
    cancel: () => invokeIpc(DOWNLOADS_CHANNELS.cancel),
    onProgress: (cb) => subscribeIpc(DOWNLOADS_CHANNELS.onProgress, cb),
    onComplete: (cb) => subscribeIpc(DOWNLOADS_CHANNELS.onComplete, cb)
  },
  game: {
    play: (input) => invokeIpc(GAME_CHANNELS.play, input),
    cancel: () => invokeIpc(GAME_CHANNELS.cancel),
    getState: () => invokeIpc(GAME_CHANNELS.getState),
    isProcessAlive: () => invokeIpc(GAME_CHANNELS.isProcessAlive),
    killProcesses: () => invokeIpc(GAME_CHANNELS.killProcesses),
    onState: (cb) => subscribeIpc(GAME_CHANNELS.onState, cb)
  },
  fivem: {
    getStatus: () => invokeIpc(FIVEM_CHANNELS.getStatus),
    setServerAddress: (address) => invokeIpc(FIVEM_CHANNELS.setServerAddress, { address }),
    launch: () => invokeIpc(FIVEM_CHANNELS.launch)
  },
  crash: {
    scanNow: () => invokeIpc(CRASH_CHANNELS.scanNow),
    openCrashLocation: (input) => invokeIpc(CRASH_CHANNELS.openCrashLocation, input),
    onCrashUploaded: (cb) => subscribeIpc(CRASH_CHANNELS.onCrashUploaded, cb)
  },
  gameFolder: {
    get: () => invokeIpc(GAME_FOLDER_CHANNELS.get),
    setDisk: (disk) => invokeIpc(GAME_FOLDER_CHANNELS.setDisk, { disk }),
    listDisks: () => invokeIpc(GAME_FOLDER_CHANNELS.listDisks),
    listInstallableDisks: () => invokeIpc(GAME_FOLDER_CHANNELS.listInstallableDisks),
    onChange: (cb) => subscribeIpc(GAME_FOLDER_CHANNELS.onChange, cb),
    migrationPlan: (disk) => invokeIpc(GAME_FOLDER_CHANNELS.migrationPlan, { disk }),
    migrationStart: (disk) => invokeIpc(GAME_FOLDER_CHANNELS.migrationStart, { disk }),
    migrationCancel: () => invokeIpc(GAME_FOLDER_CHANNELS.migrationCancel),
    migrationPending: () => invokeIpc(GAME_FOLDER_CHANNELS.migrationPending),
    onMigrationProgress: (cb) => subscribeIpc(GAME_FOLDER_CHANNELS.onMigrationProgress, cb)
  },
  mods: {
    listCatalog: () => invokeIpc(MODS_CHANNELS.listCatalog),
    refreshCatalog: () => invokeIpc(MODS_CHANNELS.refreshCatalog),
    listCategories: () => invokeIpc(MODS_CHANNELS.listCategories),
    refreshCategories: () => invokeIpc(MODS_CHANNELS.refreshCategories),
    listInstalled: () => invokeIpc(MODS_CHANNELS.listInstalled),
    install: (modId) => invokeIpc(MODS_CHANNELS.install, { modId }),
    uninstall: (modId) => invokeIpc(MODS_CHANNELS.uninstall, { modId }),
    cancel: () => invokeIpc(MODS_CHANNELS.cancel),
    checkAndUpdate: () => invokeIpc(MODS_CHANNELS.checkAndUpdate),
    refreshState: () => invokeIpc(MODS_CHANNELS.refreshState),
    setReaction: (modId, reaction) => invokeIpc(MODS_CHANNELS.setReaction, {
      modId,
      reaction
    }),
    onProgress: (cb) => subscribeIpc(MODS_CHANNELS.onProgress, cb),
    onInstalledChange: (cb) => subscribeIpc(MODS_CHANNELS.onInstalledChange, cb),
    onCatalogInvalidated: (cb) => subscribeIpc(MODS_CHANNELS.onCatalogInvalidated, () => {
      cb();
    })
  },
  maintenance: {
    clearCache: () => invokeIpc(MAINTENANCE_CHANNELS.clearCache),
    clearAssetCache: () => invokeIpc(MAINTENANCE_CHANNELS.clearAssetCache),
    fixPermissions: () => invokeIpc(MAINTENANCE_CHANNELS.fixPermissions),
    forceReverify: () => invokeIpc(MAINTENANCE_CHANNELS.forceReverify)
  },
  developer: {
    getFlags: () => invokeIpc(DEVELOPER_CHANNELS.getFlags),
    setFlag: (key, value) => invokeIpc(DEVELOPER_CHANNELS.setFlag, { key, value })
  }
};
contextBridge.exposeInMainWorld("api", api);
window.addEventListener(
  "wheel",
  (e) => {
    if (e.ctrlKey) e.preventDefault();
  },
  { passive: false, capture: true }
);
window.addEventListener(
  "keydown",
  (e) => {
    if ((e.ctrlKey || e.metaKey) && ["+", "-", "=", "_", "0"].includes(e.key)) e.preventDefault();
  },
  { capture: true }
);
