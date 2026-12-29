/**
 * Symbols the bundler inlined from node_modules. Mapping them back to their
 * package restores the imports the source files originally had.
 */
const named = (pkg, names) => Object.fromEntries(names.map(n => [n, { pkg }]));

export const VENDOR = {
  ...named('vue', [
    'ref', 'shallowRef', 'computed', 'reactive', 'shallowReactive', 'readonly', 'toRef', 'toRefs', 'toValue',
    'watch', 'watchEffect', 'watchPostEffect', 'watchSyncEffect', 'nextTick', 'markRaw', 'toRaw', 'unref',
    'isRef', 'isReactive', 'isProxy', 'customRef', 'triggerRef', 'effectScope', 'getCurrentScope', 'onScopeDispose',
    'onMounted', 'onUnmounted', 'onBeforeMount', 'onBeforeUnmount', 'onBeforeUpdate', 'onUpdated',
    'onActivated', 'onDeactivated', 'onErrorCaptured', 'onRenderTracked', 'onRenderTriggered', 'onServerPrefetch',
    'provide', 'inject', 'defineComponent', 'defineAsyncComponent', 'getCurrentInstance', 'useSlots', 'useAttrs',
    'useTemplateRef', 'useId', 'useCssVars', 'createApp', 'h', 'mergeProps', 'cloneVNode', 'isVNode',
    'Fragment', 'Teleport', 'Transition', 'TransitionGroup', 'KeepAlive', 'Suspense', 'Comment', 'Static', 'Text',
    'openBlock', 'createBlock', 'createElementBlock', 'createVNode', 'createBaseVNode', 'createElementVNode',
    'createTextVNode', 'createCommentVNode', 'createStaticVNode', 'createSlots', 'renderList', 'renderSlot',
    'withCtx', 'withDirectives', 'withModifiers', 'withKeys', 'withMemo', 'withScopeId',
    'resolveComponent', 'resolveDynamicComponent', 'resolveDirective', 'normalizeClass', 'normalizeStyle',
    'normalizeProps', 'guardReactiveProps', 'toDisplayString', 'toHandlers', 'toHandlerKey', 'camelize', 'capitalize',
    'vModelText', 'vModelCheckbox', 'vModelRadio', 'vModelSelect', 'vModelDynamic', 'vShow', 'vOnce', 'vMemo',
    'useModel', 'hasInjectionContext', 'warn', 'shallowReadonly',
  ]),
  ...named('pinia', ['defineStore', 'createPinia', 'storeToRefs', 'setActivePinia', 'getActivePinia', 'mapStores', 'acceptHMRUpdate']),
  ...named('vue-router', [
    'createRouter', 'createWebHashHistory', 'createWebHistory', 'createMemoryHistory',
    'useRouter', 'useRoute', 'RouterView', 'RouterLink', 'onBeforeRouteLeave', 'onBeforeRouteUpdate',
    'isNavigationFailure', 'NavigationFailureType', 'START_LOCATION',
  ]),
  ...named('vue-i18n', ['createI18n', 'useI18n']),
  ...named('@vueuse/core', [
    'useEventListener', 'onClickOutside', 'useElementSize', 'useResizeObserver', 'useMutationObserver',
    'useIntervalFn', 'useTimeoutFn', 'useDebounceFn', 'useThrottleFn', 'refDebounced', 'refThrottled',
    'useToggle', 'useMounted', 'useSupported', 'useScroll', 'useSwipe', 'useTemplateRefsList',
    'watchDebounced', 'watchImmediate', 'watchThrottled', 'watchWithFilter', 'useWindowSize',
    'useLocalStorage', 'useStorage', 'useClipboard', 'useMediaQuery', 'useVModel', 'unrefElement',
    'tryOnMounted', 'tryOnScopeDispose', 'useRafFn', 'useNow', 'useDateFormat', 'useFocus', 'useActiveElement',
    'useDropZone', 'useFileDialog', 'useObjectUrl', 'useVirtualList', 'useInfiniteScroll', 'useScrollLock',
    'useTransition', 'useAnimate', 'promiseTimeout', 'until', 'syncRef', 'computedAsync', 'useAsyncState',
  ]),
  purify: { pkg: 'dompurify', kind: 'default' },
  DOMPurify: { pkg: 'dompurify', kind: 'default' },
  useFocusTrapVendor: { pkg: 'focus-trap' },
};

/** Zod is re-exported through a `z` namespace in the sources. */
export const ZOD_NAMES = new Set([
  'string', 'number', 'boolean', 'object', 'array', 'union', 'intersection', 'literal', 'nullable', 'optional',
  '_enum', '_default', '_catch', 'transform', 'pipe', 'refine', 'superRefine', 'readonly', 'nonoptional',
  'prefault', 'exactOptional', 'unknown', 'never', 'email', 'url', 'uuid', 'date', 'datetime', 'time', 'duration',
  'parse', 'parseAsync', 'safeParse', 'safeParseAsync', 'ZodError', 'ZodRealError', 'ZodType',
]);

/** Names that resolve through a sibling chunk into vendor code. */
export const VENDOR_BY_TARGET = {
  'global-tzvYTt8X.js:nextTick': { pkg: 'vue', imported: 'nextTick' },
  'useFocusTrap-CRACehu9.js:_enum': { pkg: 'zod', imported: 'enum' },
  'useFocusTrap-CRACehu9.js:email': { pkg: 'zod', imported: 'email' },
  'UiDownloadStats-FwUTHi4U.js:te': { pkg: '@number-flow/vue', kind: 'default' },
};

/** Chunk-scoped entries: short vendor locals that must not leak globally. */
const M = 'main-Bc7_6smO.js', U = 'UiDownloadStats-FwUTHi4U.js', F = 'useFocusTrap-CRACehu9.js', G = 'global-tzvYTt8X.js';
Object.assign(VENDOR, {
  [`${M}::Swiper2`]: { pkg: 'swiper/vue', imported: 'Swiper' },
  [`${M}::SwiperSlide`]: { pkg: 'swiper/vue', imported: 'SwiperSlide' },
  [`${M}::Se`]: { pkg: 'vue-virtual-scroller', imported: 'RecycleScroller' },
  [`${M}::W`]: { pkg: 'vue-virtual-scroller', imported: 'DynamicScroller' },
  [`${M}::B`]: { pkg: 'vue-virtual-scroller', imported: 'DynamicScrollerItem' },
  [`${M}::fe`]: { pkg: 'vue-virtual-scroller', imported: 'WindowScroller' },
  [`${M}::d`]: { pkg: 'vue-virtual-scroller', kind: 'default' },
  [`${M}::g$1`]: { pkg: 'marked', imported: 'marked' },
  [`${U}::te`]: { pkg: '@number-flow/vue', kind: 'default' },
  [`${U}::D`]: { pkg: 'number-flow', kind: 'default' },
  [`${F}::email`]: { pkg: 'zod', imported: 'email' },
  [`${F}::index`]: { pkg: '@chenfengyuan/vue-countdown', kind: 'default' },
  [`${F}::x`]: { pkg: 'vue3-otp-input', kind: 'default' },
  [`${F}::z`]: { pkg: 'vue3-otp-input', imported: 'SingleOtpInput' },
});


const A = 'auth-IWuwadwq.js';
Object.assign(VENDOR, {
  [`${A}::Nr`]: { pkg: '@vuepic/vue-datepicker', imported: 'VueDatePicker' },
  [`${A}::de`]: { pkg: 'date-fns/locale', imported: 'de' },
  [`${A}::ru`]: { pkg: 'date-fns/locale', imported: 'ru' },
  [`${A}::uk`]: { pkg: 'date-fns/locale', imported: 'uk' },
  [`${A}::pl`]: { pkg: 'date-fns/locale', imported: 'pl' },
  [`${A}::enUS`]: { pkg: 'date-fns/locale', imported: 'enUS' },
});
Object.assign(VENDOR_BY_TARGET, {
  'useFocusTrap-CRACehu9.js:string': { pkg: 'zod', imported: 'string' },
  'useFocusTrap-CRACehu9.js:object': { pkg: 'zod', imported: 'object' },
});
