/** Module map for the `global` chunk (vendor runtime + app-wide singletons). */
export const globalMap = [
  // @vue/runtime-dom, pinia, vue-i18n
  { kind: 'skip', from: 2, to: 12751 },

  // the ru locale, inlined by vite's JSON import — re-extracted to src/i18n/launcher/ru.json
  { kind: 'skip', from: 'launcher', to: 'ru$1' },

  { out: 'src/renderer/i18n/languages.ts', from: 'languagesList$1', to: 'languagesList', exportAll: true },

  // hand-written back into src/renderer/i18n/index.ts (import.meta.glob cannot be recovered verbatim)
  { out: 'src/renderer/i18n/index.ts', kind: 'alias', from: 'ru', to: 'setLocale' },

  { out: 'src/renderer/api/index.ts', from: 'useMainApi', to: 'useSharedApi', exportAll: true },

  // @vueuse/shared internals
  { kind: 'skip', from: 'tryOnScopeDispose', to: 'watchImmediate' },

  { out: 'src/renderer/stores/settings.ts', from: 'PREFS_KEYS', to: 'useSettingsStore', exportAll: true },
  { out: 'src/renderer/utils/cdn.ts', from: 'CDN_HOSTS', to: 'proxiedImage', exportAll: true },
  { out: 'src/renderer/composables/useLazyMount.ts', from: 'useLazyMount', to: 'useLazyMount', exportAll: true },
  { out: 'src/renderer/components/ui/UiSkeleton.vue', kind: 'sfc', from: '_sfc_main$3', to: 'UiSkeleton' },
  { out: 'src/renderer/components/media/ImageComponent.vue', kind: 'sfc', from: '_hoisted_1$1', to: 'ImageComponent' },
  { out: 'src/renderer/components/ui/UiSpinner.vue', kind: 'sfc', from: '_sfc_main$1', to: 'UiSpinner' },

  // dompurify
  { kind: 'skip', from: '_arrayLikeToArray', to: 'purify' },

  { out: 'src/renderer/utils/statedPromise.ts', from: 'createStatedPromise', to: 'createStatedPromise', exportAll: true },
  { out: 'src/renderer/components/media/SVGComponent.vue', kind: 'sfc', from: '_hoisted_1', to: 'SVGComponent' },
];
