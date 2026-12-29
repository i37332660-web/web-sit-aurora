import { defineStore } from "pinia";
import { computed, inject, provide, reactive, ref, shallowRef } from "vue";
import { useI18n } from "vue-i18n";
import { string } from "zod";
import { toApiError } from "../api/bridgeError";
import { useAuthApi, useSharedApi } from "../api/index";
import { useNotificationStore } from "../stores/notifications";
import { normalizeFieldInput } from "./fieldRules";

export const useAuthStore = defineStore("auth", () => {
  const api = useAuthApi();
  const snapshot = shallowRef({ state: "restoring" });
  const lastError = ref(null);
  const busy = ref(false);
  let eventSeen = false;
  api.auth.onAuthState((s) => {
    eventSeen = true;
    snapshot.value = s;
  });
  api.auth.getAuthState().then((s) => {
    if (!eventSeen) snapshot.value = s;
  }).catch((err) => {
    console.warn("auth: getAuthState failed", err);
  });
  async function login(email, password, captcha, flags = {
    rememberMe: false,
    foreignDevice: false
  }) {
    return runAction(
      () => api.auth.login({
        email,
        password,
        rememberMe: flags.rememberMe,
        foreignDevice: flags.foreignDevice,
        ...captcha === void 0 ? {} : { captcha }
      })
    );
  }
  async function confirm2FA(challengeId, code) {
    return runAction(() => api.auth.confirm2FA({ challengeId, code }));
  }
  async function cancelTwoFa() {
    await api.auth.cancelTwoFa();
  }
  async function register(payload) {
    return runAction(() => api.auth.register(payload));
  }
  async function registerCheckAvailability(input) {
    return runAction(() => api.auth.registerCheckAvailability(input));
  }
  async function registerConfirmEmail(code) {
    return runAction(() => api.auth.registerConfirmEmail({ code }));
  }
  async function registerResendEmailCode() {
    const r = await runAction(() => api.auth.registerResendEmailCode());
    return r ? r.resendAvailableAt : null;
  }
  async function loginResendCode() {
    const r = await runAction(() => api.auth.loginResendCode());
    return r ? r.resendAvailableAt : null;
  }
  async function requestPasswordReset(email, captcha) {
    const r = await runAction(
      () => api.auth.requestPasswordReset(captcha === void 0 ? { email } : { email, captcha })
    );
    return r !== null;
  }
  async function confirmPasswordReset(token, newPassword) {
    const r = await runAction(() => api.auth.confirmPasswordReset({ token, newPassword }));
    return r !== null;
  }
  function clearError() {
    lastError.value = null;
  }
  async function runAction(action) {
    if (busy.value) {
      lastError.value = null;
      return null;
    }
    busy.value = true;
    lastError.value = null;
    try {
      return await action();
    } catch (raw) {
      lastError.value = toApiError(raw);
      return null;
    } finally {
      busy.value = false;
    }
  }
  return {
    snapshot,
    lastError,
    busy,
    login,
    confirm2FA,
    cancelTwoFa,
    register,
    registerCheckAvailability,
    registerConfirmEmail,
    registerResendEmailCode,
    loginResendCode,
    requestPasswordReset,
    confirmPasswordReset,
    clearError
  };
});

export const useRegisterFlowStore = defineStore("registerFlow", () => {
  const nickname = ref("");
  const email = ref("");
  const password = ref("");
  const birthday = ref(null);
  const promo = ref("");
  const detailsComplete = computed(() => nickname.value.length > 0 && email.value.length > 0);
  function reset() {
    nickname.value = "";
    email.value = "";
    password.value = "";
    birthday.value = null;
    promo.value = "";
  }
  return { nickname, email, password, birthday, promo, detailsComplete, reset };
});

export function useAuthForm(initialValues, options) {
  const values = reactive({ ...initialValues });
  const isSubmitting = ref(false);
  const isValid = computed(() => options.schema.safeParse(values).success);
  const onBlur = (_field) => {
  };
  const onInput = (_field) => {
  };
  const submit = async () => {
    if (isSubmitting.value) return;
    const parsed = options.schema.safeParse(values);
    if (!parsed.success) return;
    isSubmitting.value = true;
    try {
      await options.onSubmit(parsed.data);
    } finally {
      isSubmitting.value = false;
    }
  };
  return {
    values,
    isSubmitting,
    isValid: isValid,
    onBlur,
    onInput,
    submit
  };
}

export const CAPTCHA_KEY = /* @__PURE__ */ Symbol("captcha-prompt");

export const provideCaptchaPrompt = () => {
  const api = useSharedApi();
  const activeConfig = shallowRef(null);
  const pendingResolve = ref(null);
  const resolve = (result) => {
    const r = pendingResolve.value;
    pendingResolve.value = null;
    activeConfig.value = null;
    if (r) r(result);
  };
  const requestSolution = async (action) => {
    let config;
    try {
      config = await api.auth.getCaptchaType(action);
    } catch (raw) {
      console.warn("[captcha] getCaptchaType failed", raw);
      return { kind: "error", error: toApiError(raw) };
    }
    if (config.type === "none") {
      return { kind: "skipped" };
    }
    return new Promise((res) => {
      pendingResolve.value = res;
      activeConfig.value = { config, action };
    });
  };
  const exposed = {
    activeConfig,
    resolve,
    requestSolution
  };
  provide(CAPTCHA_KEY, exposed);
  return exposed;
};

export const useCaptchaPrompt = () => {
  const api = inject(CAPTCHA_KEY);
  if (!api) {
    throw new Error(
      "useCaptchaPrompt: no provider in tree. Call provideCaptchaPrompt() in the auth layout."
    );
  }
  return api;
};

export const ERR = {
  userNotFound: 1101,
  captchaNotVerified: 1201,
  emailAlreadyUsed: 1304,
  loginAlreadyUsed: 1310,
  tooManyRequests: 1315,
  userInvalidTwoFactor: 4003,
  invalidPassword: 4006,
  loginConfirmationCodeIsInvalid: 4013,
  loginConfirmationCodeHasExpired: 4014,
  registerConfirmationCodeIsInvalid: 4100,
  invalidPasswordResetToken: 4015,
  invalidLogin: 4021,
  invalidCredentials: 4023
};

export const useApiErrorMessage = () => {
  const { t } = useI18n();
  return (err) => {
    if (err === null) return "";
    if (err.code === "ABORTED") return "";
    if (err.code === "NETWORK") return t("auth.errors.network");
    if (err.code === "TIMEOUT") return t("auth.errors.timeout");
    if (err.code === "INVALID_RESPONSE") return t("auth.errors.unknown", { code: "parse" });
    const body = err.body ?? {};
    switch (body.error) {
      case ERR.invalidCredentials:
      case ERR.invalidPassword:
      case ERR.invalidLogin:
        return t("auth.errors.invalidCredentials");
      case ERR.userNotFound:
        return t("auth.errors.userNotFound");
      case ERR.captchaNotVerified:
        return t("auth.errors.captchaRejected");
      case ERR.emailAlreadyUsed:
      case ERR.loginAlreadyUsed:
        return t("auth.errors.emailTaken");
      case ERR.loginConfirmationCodeIsInvalid:
      case ERR.registerConfirmationCodeIsInvalid:
        return t("auth.errors.codeMismatch");
      case ERR.loginConfirmationCodeHasExpired:
        return t("auth.errors.codeExpired");
      case ERR.userInvalidTwoFactor:
        return t("auth.errors.invalidTwoFactor");
      case ERR.invalidPasswordResetToken:
        return t("auth.errors.invalidResetToken");
      case ERR.tooManyRequests:
        return t("auth.errors.rateLimited");
    }
    const apiCode = body.error ?? err.status;
    return t("auth.errors.unknown", {
      code: apiCode !== void 0 ? String(apiCode) : "http"
    });
  };
};

export const useCaptchaGate = () => {
  const store = useAuthStore();
  const captchaPrompt = useCaptchaPrompt();
  const notify = useNotificationStore();
  const formatError = useApiErrorMessage();
  const requestCaptcha = async (action) => {
    const captcha = await captchaPrompt.requestSolution(action);
    if (captcha.kind === "cancelled") return { ok: false };
    if (captcha.kind === "error") {
      store.lastError = captcha.error;
      const msg = formatError(captcha.error);
      if (msg) notify.error(msg);
      return { ok: false };
    }
    return { ok: true, solution: captcha.kind === "solved" ? captcha.solution : void 0 };
  };
  const notifyLastError = () => {
    const msg = formatError(store.lastError);
    if (msg) notify.error(msg);
  };
  return { requestCaptcha, notifyLastError };
};

export function schemaFromRules(rules, opts) {
  let schema = opts?.trim ? string().transform(normalizeFieldInput) : string();
  for (const rule of rules) {
    schema = schema.refine(rule.test, { message: rule.key });
  }
  return schema;
}
