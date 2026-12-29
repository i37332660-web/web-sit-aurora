/** Component / module name -> source path, for the main-window chunk. */
const ui = (n) => [n, `src/renderer/components/ui/${n}.vue`];
const home = (n) => [n, `src/renderer/main/pages/home/${n}.vue`];
const mods = (n) => [n, `src/renderer/main/pages/mods/${n}.vue`];
const settings = (n) => [n, `src/renderer/main/pages/settings/${n}.vue`];
const profile = (n) => [n, `src/renderer/main/pages/profile/${n}.vue`];
const shell = (n) => [n, `src/renderer/main/components/${n}.vue`];
const media = (n) => [n, `src/renderer/components/media/${n}.vue`];

export const mainNames = Object.fromEntries([
  // ---- generic UI kit ------------------------------------------------
  ...['UiOnlineBlock', 'UiTag', 'UiServerRow', 'UiServerRowSkeleton', 'UiEmptyState', 'UiImage',
    'UiMetaItem', 'UiContentCard', 'UiContentCardSkeleton', 'UiDropdown', 'UiArrowButton',
    'UiModParamRow', 'UiLikeButton', 'UiSocial', 'UiIconButton', 'UiMediaBlock', 'UiCarousel',
    'UiMediaViewer', 'UiCollapsibleText', 'UiConfirmModal', 'UiSettingRow', 'UiSlider', 'UiToggle',
    'UiModalBase', 'UiNotice', 'UiCredentialField', 'UiAuthIndicator', 'UiDeviceRow',
    'UiDeviceRowSkeleton', 'UiHistoryRow', 'UiHistoryRowSkeleton', 'UiPanelButton', 'UiProfileButton',
    'UiBadge', 'UiGameBlock'].map(ui),

  // ---- home / play ---------------------------------------------------
  ...['HomeGuideCard', 'HomeLatestUpdates', 'HomePage'].map(home),

  // ---- mods ----------------------------------------------------------
  ...['ModsPage', 'ModPage', 'ModConflictNotice', 'ModParamsSection', 'ModSingleParam',
    'ModInstallModal'].map(mods),

  // ---- settings ------------------------------------------------------
  ...['SettingsShell', 'SettingsModal', 'SettingsGeneral', 'SettingsAdvanced', 'SettingsMods',
    'SettingsDeveloper', 'ChangeGtaPathModal', 'ChangeGameDiskModal', 'BranchPicker',
    'ConnectByIpModal', 'MigrateGameFilesModal'].map(settings),

  // ---- profile -------------------------------------------------------
  ...['ProfileModal', 'ProfileSecurity', 'ProfileDevices', 'ProfileHistory', 'AvatarCropper',
    'AvatarModal', 'EndSessionModal', 'ChangeEmailModal', 'ChangePasswordModal',
    'AuthenticatorPhone', 'Enable2FAModal', 'Disable2FAModal'].map(profile),

  // ---- app shell -----------------------------------------------------
  ...['ListSectionHeader', 'SideNav', 'ProjectSwitcher', 'GameLaunchModal', 'CriticalErrorOverlay',
    'NoGtaModal', 'DevModalsPanel', 'SelectProjectOverlay'].map(shell),

  ['App', 'src/renderer/main/App.vue'],

  // ---- plain modules (keyed by their last declared name) --------------
  ['serverColor', 'src/renderer/utils/serverColor.ts'],
  ['extractYouTubeId', 'src/renderer/utils/videoGuides.ts'],
  ['proxyMarkdownImages', 'src/renderer/utils/markdown.ts'],
  ['useNewsCard', 'src/renderer/composables/useNewsCard.ts'],
  ['mediaTypeFromUrl', 'src/renderer/utils/media.ts'],
  ['useImagePreload', 'src/renderer/composables/useImagePreload.ts'],
  ['backgroundRoutePath', 'src/renderer/composables/useBackgroundRoute.ts'],
  ['useProjectName', 'src/renderer/composables/useProjectName.ts'],
  ['useDeveloperStore', 'src/renderer/stores/developer.ts'],
  ['useAvatarErrorMessage', 'src/renderer/composables/useAvatarErrorMessage.ts'],
  ['useProfileErrorMessage', 'src/renderer/composables/useProfileErrorMessage.ts'],
  ['useMinimizeOnLaunch', 'src/renderer/main/router/index.ts'],
  ['useDeepLinkJoin', 'src/renderer/composables/useDeepLinkJoin.ts'],
]);

/** Ranges the generator cannot name on its own, applied after generation. */
export const mainOverrides = [
  { match: 'src/renderer/lib/__vite__mapDeps.ts', drop: true },
  { match: 'src/renderer/lib/mod4.ts', split: [
    { out: 'src/renderer/stores/project.ts', from: 'useProjectStore', to: 'useProjectStore' },
    { out: 'src/renderer/stores/gameFolder.ts', from: 'useGameFolderStore', to: 'useGameFolderStore' },
    { out: 'src/renderer/stores/game.ts', from: 'gbOrUnknown', to: 'useGameStore' },
    { out: 'src/renderer/stores/masterlist.ts', from: 'useMasterlistStore', to: 'useMasterlistStore' },
    { out: 'src/renderer/composables/useServerCategories.ts', from: 'useServerCategories', to: 'useServerCategories' },
    { out: 'src/renderer/composables/useGridFillCount.ts', from: 'useGridFillCount', to: 'useGridFillCount' },
    // already emitted from the main-process bundle
    { out: 'src/shared/project.ts', kind: 'alias', from: 'PROJECTS', to: 490 },
  ] },
  { match: 'src/renderer/composables/useNewsCard.ts', split: [
    { out: 'src/renderer/stores/news.ts', from: 'sortNewsItems', to: 'useNewsStore' },
    { out: 'src/renderer/composables/useNewsCard.ts', from: 'toSeeds', to: 'useNewsCard' },
  ] },
  { match: 'src/renderer/utils/media.ts', split: [
    { out: 'src/renderer/stores/mods.ts', from: 'ACTIVITY_POLL_MS', to: 'useModsStore' },
    { out: 'src/renderer/composables/useModText.ts', from: 'useModText', to: 'sortModsByPriority' },
    { out: 'src/renderer/utils/media.ts', from: 'VIDEO_EXT_RE', to: 'mediaTypeFromUrl' },
  ] },
  { match: 'src/renderer/composables/useImagePreload.ts', split: [
    { out: 'src/renderer/composables/useModSelection.ts', from: 'leavesOf', to: 'useModSelection' },
    { out: 'src/renderer/composables/useModConflicts.ts', from: 'leavesOfMod', to: 'useModConflicts' },
    { out: 'src/renderer/composables/useImagePreload.ts', from: 'useImagePreload', to: 'useImagePreload' },
  ] },
  { match: 'src/renderer/composables/useAvatarErrorMessage.ts', split: [
    { out: 'src/renderer/stores/profile.ts', from: 'useProfileStore', to: 'useProfileStore' },
    { out: 'src/renderer/composables/useSiteHandoff.ts', from: 'REDIRECT_PATHS', to: 'useSiteHandoff' },
    { out: 'src/renderer/composables/useAvatarErrorMessage.ts', from: 'ERR$1', to: 'useAvatarErrorMessage' },
  ] },
  { match: 'src/renderer/main/router/index.ts', split: [
    { out: 'src/renderer/main/router/index.ts', from: 'routes', to: 'router' },
    { out: 'src/renderer/composables/useMinimizeOnLaunch.ts', from: 'useMinimizeOnLaunch', to: 'useMinimizeOnLaunch' },
  ] },
  { match: 'src/renderer/lib/mod821.ts', rename: 'src/renderer/main/main.ts' },
];
