/** Module maps for the shared renderer chunks. `kind: 'skip'` = vendor code. */

export const useFocusTrapMap = [
  // vue-router + @vueuse/core
  { kind: 'skip', from: 'defaultWindow', to: 'createRouter' },

  { out: 'src/renderer/api/bridgeError.ts', from: 'BRIDGE_ERROR_PREFIX', to: 'toApiError', exportAll: true },

  // zod (runtime schema validation)
  { kind: 'skip', from: '_a$1', to: 'superRefine' },

  { out: 'src/renderer/stores/notifications.ts', from: 'useNotificationStore', to: 'useNotificationStore', exportAll: true },
  { out: 'src/renderer/components/ui/UiInput.vue', kind: 'sfc', from: '_hoisted_1$8', to: 'UiInput' },
  { out: 'src/renderer/components/ui/icons.ts', from: 'ICON_PATHS', to: 'iconPath', exportAll: true },
  { out: 'src/renderer/components/ui/UiIcon.vue', kind: 'sfc', from: '_sfc_main$a', to: 'UiIcon' },
  { out: 'src/renderer/components/ui/UiPasswordInput.vue', kind: 'sfc', from: '_hoisted_1$7', to: 'UiPasswordInput' },
  { out: 'src/renderer/components/ui/UiCheckbox.vue', kind: 'sfc', from: '_hoisted_1$6', to: 'UiCheckbox' },
  { out: 'src/renderer/components/ui/UiButton.vue', kind: 'sfc', from: '_hoisted_1$5', to: 'UiButton' },
  { out: 'src/renderer/components/ui/UiTextButton.vue', kind: 'sfc', from: '_hoisted_1$4', to: 'UiTextButton' },
  { out: 'src/renderer/components/ui/UiValidationPopup.vue', kind: 'sfc', from: '_hoisted_1$3', to: 'UiValidationPopup' },
  { out: 'src/renderer/validation/fieldRules.ts', from: 'SPECIAL_CHARS', to: 'useInputError', exportAll: true },

  // maska / input-mask vendor
  { kind: 'skip', from: 6436, to: 6436 },

  { out: 'src/renderer/components/ui/UiOtpInput.vue', kind: 'sfc', from: '_sfc_main$4', to: 'UiOtpInput' },

  // easytimer-like countdown vendor
  { kind: 'skip', from: 6676, to: 6685 },

  { out: 'src/renderer/components/ui/UiResendTimer.vue', kind: 'sfc', from: '_hoisted_1$2', to: 'UiResendTimer' },
  { out: 'src/renderer/composables/useAvailabilityCheck.ts', from: 'useAvailabilityCheck', to: 'availabilityItems', exportAll: true },
  { out: 'src/renderer/config/links.ts', from: 'RECOVERY_RU', to: 'crashLinks', exportAll: true },
  { out: 'src/renderer/composables/useRegion.ts', from: 'useRegion', to: 'useRegion', exportAll: true },
  { out: 'src/renderer/stores/app.ts', from: 'useAppStore', to: 'useAppStore', exportAll: true },
  { out: 'src/renderer/stores/sound.ts', from: 'SOUNDS', to: 'useSoundStore', exportAll: true },
  { out: 'src/renderer/composables/useUiSounds.ts', from: 'MAX_DEPTH', to: 'useUiSounds', exportAll: true },
  { out: 'src/renderer/composables/useWindowControls.ts', from: 'isMaximizable', to: 'useWindowControls', exportAll: true },
  { out: 'src/renderer/components/ui/UiWindowButton.vue', kind: 'sfc', from: '_sfc_main$2', to: 'UiWindowButton' },
  { out: 'src/renderer/components/layout/WindowTitlebar.vue', kind: 'sfc', from: '_hoisted_1$1', to: 'WindowTitlebar' },
  { out: 'src/renderer/components/ui/UiToast.vue', kind: 'sfc', from: '_hoisted_1', to: 'UiToast' },

  // these are the shared env modules, already emitted from the main bundle
  { out: 'src/shared/env/releaseChannel.ts', kind: 'alias', from: 'isProductionChannel', to: 'isInternalChannel' },
  { out: 'src/shared/env/region.ts', kind: 'alias', from: 'REGION_VALUES', to: 'allowedRegionsByProject' },

  { out: 'src/renderer/composables/useProject.ts', from: 'useProject', to: 'useProject', exportAll: true },
  { out: 'src/renderer/composables/useRegionSelect.ts', from: 'useRegionSelect', to: 'useRegionSelect', exportAll: true },
  { out: 'src/renderer/composables/useFocusTrap.ts', from: 'FOCUSABLE_SELECTOR', to: 'useFocusTrap', exportAll: true },
];

export const uiDownloadStatsMap = [
  { out: 'src/renderer/components/ui/UiProgressBar.vue', kind: 'sfc', from: '_hoisted_1$1', to: 'UiProgressBar' },
  // Intl/number-format vendor bundled into this chunk
  { kind: 'skip', from: 98, to: 612 },
  { out: 'src/renderer/utils/format.ts', from: 'formatOptions', to: 'maskHwid', exportAll: true },
  { out: 'src/renderer/components/ui/UiDownloadStats.vue', kind: 'sfc', from: 'rollTransformTiming', to: 'UiDownloadStats' },
];

export const indexChunkMap = [
  { out: 'src/renderer/pages/news/NewsSection.vue', kind: 'sfc', from: '_sfc_main', to: '_sfc_main' },
];

export const listChunkMap = [
  { out: 'src/renderer/pages/news/List.vue', kind: 'sfc', from: 'newsTags', to: 'List' },
];

export const detailsChunkMap = [
  { out: 'src/renderer/pages/news/Details.vue', kind: 'sfc', from: '_hoisted_1', to: 'Details' },
];

export const updaterMap = [
  { out: 'src/renderer/updater/App.vue', kind: 'sfc', from: '_hoisted_1', to: 'App' },
  { out: 'src/renderer/updater/main.ts', from: 'app', to: '$END' },
];
