/** Component / module name -> source path, for the auth-window chunk. */
const page = (n) => [n, `src/renderer/auth/pages/${n}.vue`];
const comp = (n) => [n, `src/renderer/auth/components/${n}.vue`];
const ui = (n) => [n, `src/renderer/components/ui/${n}.vue`];

export const authNames = Object.fromEntries([
  ...['LoginPage', 'Confirm2FAPage', 'RegisterDetailsPage', 'CredentialsPage', 'ConfirmPage',
    'EmailPage'].map(page),
  ...['RegisterLayout', 'ResetLayout', 'AuthRegionSelect', 'AuthPromoPanel', 'CaptchaModal',
    'MajesticIdInfoModal'].map(comp),
  ...['UiStepProgress', 'UiSlideRouterView', 'UiDatePicker', 'UiInfoBlock', 'UiLang',
    'UiLangSelect'].map(ui),
  ['App', 'src/renderer/auth/App.vue'],

  ['useAuthStore', 'src/renderer/stores/auth.ts'],
  ['useRegisterFlowStore', 'src/renderer/stores/registerFlow.ts'],
  ['useAuthForm', 'src/renderer/auth/composables/useAuthForm.ts'],
  ['useCaptchaPrompt', 'src/renderer/auth/composables/useCaptchaPrompt.ts'],
  ['useApiErrorMessage', 'src/renderer/auth/composables/useApiErrorMessage.ts'],
  ['useCaptchaGate', 'src/renderer/auth/composables/useCaptchaGate.ts'],
  ['schemaFromRules', 'src/renderer/validation/schemaFromRules.ts'],

  ['RegisterCredentialsPage', 'src/renderer/auth/pages/register/CredentialsPage.vue'],
  ['RegisterConfirmPage', 'src/renderer/auth/pages/register/ConfirmPage.vue'],
  ['RegisterDetailsPage', 'src/renderer/auth/pages/register/DetailsPage.vue'],
  ['ResetEmailPage', 'src/renderer/auth/pages/reset/EmailPage.vue'],
  ['ResetConfirmPage', 'src/renderer/auth/pages/reset/ConfirmPage.vue'],
  ['useResetFlowStore', 'src/renderer/stores/resetFlow.ts'],
  ['router', 'src/renderer/auth/router/index.ts'],
  ['useAuthBackground', 'src/renderer/auth/composables/useAuthBackground.ts'],
  ['loadScript', 'src/renderer/auth/captcha/loadScript.ts'],
]);

export const authOverrides = [
  { match: 'src/renderer/lib/mod619.ts', rename: 'src/renderer/auth/main.ts' },
  { match: 'src/renderer/auth/composables/useCaptchaPrompt.ts', split: [
    { out: 'src/renderer/auth/composables/useCaptchaPrompt.ts', from: 'CAPTCHA_KEY', to: 'useCaptchaPrompt' },
  ] },
  { match: 'src/renderer/auth/composables/useApiErrorMessage.ts', split: [
    { out: 'src/renderer/auth/composables/useApiErrorMessage.ts', from: 'ERR', to: 'useApiErrorMessage' },
  ] },
];
