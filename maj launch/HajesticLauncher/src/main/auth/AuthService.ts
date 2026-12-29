import { isErr, isOk, ok } from "../../shared/core/result";
import { causeMessage } from "../assets/assetCache";
import { API_ERRORS, ENDPOINTS } from "./endpoints";

const DEFAULT_ACCESS_TTL_MS = 60 * 60 * 1e3;

const REFRESH_SKEW_MS = 3e4;

const SIGNED_OUT = { state: "signed-out" };

const signedIn = (user) => {
  return user === void 0 ? { state: "signed-in" } : { state: "signed-in", user };
};

export class AuthService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  // До первого restoreSession статус сессии неизвестен — auth-окно по
  // 'restoring' показывает «Проверку авторизации» вместо логин-формы.
  // restoreSession гарантированно переводит снапшот в терминальное состояние
  // (см. catch-обёртку ниже).
  snapshot = { state: "restoring" };
  listeners = /* @__PURE__ */ new Set();
  inflightRefresh = null;
  refreshTimer = null;
  pendingLogin = null;
  pendingRegistration = null;
  getSnapshot() {
    return this.snapshot;
  }
  onChange(cb) {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }
  setSnapshot(next) {
    this.snapshot = next;
    for (const listener of this.listeners) {
      try {
        listener(next);
      } catch (cause) {
        this.deps.logger.error("auth listener threw", { cause: causeMessage(cause) });
      }
    }
  }
  async restoreSession() {
    try {
      return await this.doRestoreSession();
    } catch (cause) {
      this.deps.logger.error("restore session threw", { cause: causeMessage(cause) });
      this.setSnapshot(SIGNED_OUT);
      return SIGNED_OUT;
    }
  }
  async doRestoreSession() {
    this.clearRefreshTimer();
    const savedAccess = this.deps.tokens.getPersistedAccess();
    const refresh = this.deps.tokens.getRefresh();
    if (!savedAccess && !refresh) {
      this.setSnapshot(SIGNED_OUT);
      return SIGNED_OUT;
    }
    if (savedAccess) {
      this.deps.tokens.setAccess(savedAccess, Date.now() + DEFAULT_ACCESS_TTL_MS);
      const verdict = await this.tokenVerify();
      if (verdict === "ok" || verdict === "unreachable") {
        this.scheduleRefresh(DEFAULT_ACCESS_TTL_MS);
        return this.snapshotFromUser(await this.fetchUser());
      }
    }
    if (!refresh) {
      this.deps.tokens.clearAccess();
      this.setSnapshot(SIGNED_OUT);
      return SIGNED_OUT;
    }
    const refreshed = await this.refreshAccessToken();
    if (isErr(refreshed)) {
      this.deps.logger.warn("session restore failed", { code: refreshed.error.code });
      if (refreshed.error.status === 401 || refreshed.error.status === 403) {
        this.deps.tokens.clearRefresh();
        this.deps.tokens.clearAccess();
      }
      this.setSnapshot(SIGNED_OUT);
      return SIGNED_OUT;
    }
    return this.snapshotFromUser(await this.fetchUser());
  }
  snapshotFromUser(user) {
    if (isErr(user)) {
      if (user.error.status === 401 || user.error.status === 403) {
        this.deps.logger.info("profile rejected as invalid during restore — signing out");
        this.signOutLocally();
        return SIGNED_OUT;
      }
      this.deps.logger.warn("user fetch after restore failed", { code: user.error.code });
      this.setSnapshot({ state: "signed-in" });
      return this.snapshot;
    }
    this.setSnapshot({ state: "signed-in", user: user.value });
    return this.snapshot;
  }
  async login(payload) {
    return this.submitLogin(payload, void 0);
  }
  async submitLogin(payload, twoFaCode) {
    const trustedKey = this.deps.tokens.getTrustedDeviceKey(payload.email);
    const response = await this.deps.http.send({
      method: "POST",
      path: ENDPOINTS.tokenLogin,
      body: encodeLoginBody(payload, twoFaCode, trustedKey)
    });
    if (isErr(response)) {
      const code = extractErrorCode(response.error.body);
      if (code === API_ERRORS.userTwoFactorRequired || code === API_ERRORS.loginConfirmationCodeRequired) {
        const via = code === API_ERRORS.userTwoFactorRequired ? "totp" : "email";
        const masked = via === "email" ? extractMaskedEmail(response.error.body) : void 0;
        this.pendingLogin = payload;
        this.setSnapshot({
          state: "requires-2fa",
          twoFa: {
            challengeId: "pending",
            via,
            expiresAt: Date.now() + 5 * 60 * 1e3,
            ...masked ? { maskedEmail: masked } : {},
            // Кулдаун кнопки «Отправить ещё раз» — только для email-2FA (код в
            // почте); у TOTP его нет. 60с как и в register/reset-резендах.
            ...via === "email" ? { resendAvailableAt: Date.now() + 6e4 } : {}
          }
        });
        return ok(this.snapshot);
      }
      if (code === API_ERRORS.userEmailNotConfirmed) {
        const masked = extractMaskedEmail(response.error.body) ?? payload.email;
        this.pendingLogin = payload;
        this.pendingRegistration = {
          email: payload.email,
          password: payload.password
        };
        this.deps.http.send({
          method: "POST",
          path: ENDPOINTS.emailConfirmationResend,
          body: { login: payload.email }
        }).catch((cause) => {
          this.deps.logger.warn("auto-resend on email-not-confirmed failed", {
            cause: causeMessage(cause)
          });
        });
        this.setSnapshot({
          state: "requires-email-confirm",
          pendingEmail: {
            email: masked,
            resendAvailableAt: Date.now() + 1e4
          }
        });
        return ok(this.snapshot);
      }
      return response;
    }
    const tokens = response.value.result;
    this.pendingLogin = null;
    if (tokens.rememberMeKey) {
      this.deps.tokens.setTrustedDeviceKey(payload.email, tokens.rememberMeKey);
      this.deps.logger.info("trusted device key saved");
    }
    this.persistTokens(tokens);
    const user = await this.fetchUserOrNull();
    this.setSnapshot(signedIn(user));
    return ok(this.snapshot);
  }
  async confirm2FA(payload) {
    if (!this.pendingLogin) {
      return {
        ok: false,
        error: {
          code: "HTTP_ERROR",
          message: "no pending 2FA",
          status: 409
        }
      };
    }
    return this.submitLogin(this.pendingLogin, payload.code);
  }
  async register(payload) {
    const response = await this.deps.http.send({
      method: "POST",
      path: ENDPOINTS.registration,
      body: encodeRegisterBody(payload)
    });
    if (isErr(response)) return response;
    this.pendingRegistration = {
      email: payload.email,
      password: payload.password
    };
    this.setSnapshot({
      state: "requires-email-confirm",
      pendingEmail: {
        email: payload.email,
        // 60 секунд кулдауна, чтобы экран подтверждения показывал реальный
        // отсчёт («59 сек» из дизайна). Бэкенд своё окно дебаунса не
        // сообщает, как и в resend-пути ниже — значение выбрано как UX.
        resendAvailableAt: Date.now() + 6e4
      }
    });
    return ok(this.snapshot);
  }
  async registerCheckAvailability(input) {
    const body = {};
    if (input.email) body["email"] = input.email;
    if (input.nickname) body["login"] = input.nickname;
    const response = await this.deps.http.send({
      method: "POST",
      path: ENDPOINTS.registrationCheckAvailability,
      body
    });
    if (isErr(response)) return response;
    const result = response.value.result;
    return ok({
      emailAvailable: result.emailAvailable !== false,
      loginAvailable: result.loginAvailable !== false
    });
  }
  async registerConfirmEmail(payload) {
    const response = await this.deps.http.send({
      method: "POST",
      path: ENDPOINTS.emailConfirmation,
      body: { code: payload.code, source: "LAUNCHER" }
    });
    if (isErr(response)) return response;
    this.persistTokens(response.value.result);
    this.pendingRegistration = null;
    const user = await this.fetchUserOrNull();
    this.setSnapshot(signedIn(user));
    return ok(this.snapshot);
  }
  async registerResendEmailCode() {
    const login = this.pendingRegistration?.email;
    if (!login) {
      return {
        ok: false,
        error: { code: "HTTP_ERROR", message: "no pending registration", status: 409 }
      };
    }
    const response = await this.deps.http.send({
      method: "POST",
      path: ENDPOINTS.emailConfirmationResend,
      body: { login }
    });
    if (isErr(response)) return response;
    return ok({ resendAvailableAt: Date.now() + 6e4 });
  }
  /**
   * Повторно шлёт email-код 2FA логина. Бэк (`id/login/resend-code`) хочет
   * login+password — берём их из `pendingLogin` (живёт, пока висит 2FA-челлендж,
   * см. submitLogin). Без него (челлендж сброшен) — 409. 1:1 с ориг-лаунчером.
   */
  async loginResendCode() {
    const pending = this.pendingLogin;
    if (!pending) {
      return {
        ok: false,
        error: { code: "HTTP_ERROR", message: "no pending login", status: 409 }
      };
    }
    const response = await this.deps.http.send({
      method: "POST",
      path: ENDPOINTS.loginResendCode,
      body: { login: pending.email, password: pending.password }
    });
    if (isErr(response)) return response;
    return ok({ resendAvailableAt: Date.now() + 6e4 });
  }
  cancelTwoFa() {
    if (this.snapshot.state !== "requires-2fa") return;
    this.pendingLogin = null;
    this.setSnapshot(SIGNED_OUT);
  }
  async requestPasswordReset(payload) {
    const response = await this.deps.http.send({
      method: "POST",
      path: ENDPOINTS.passwordResetRequest,
      body: encodeResetRequestBody(payload)
    });
    if (isErr(response)) return response;
    return ok(void 0);
  }
  async confirmPasswordReset(payload) {
    const response = await this.deps.http.send({
      method: "POST",
      path: ENDPOINTS.passwordResetConfirm,
      body: { code: payload.token, newPassword: payload.newPassword }
    });
    if (isErr(response)) return response;
    return ok(void 0);
  }
  async getCurrentUser() {
    return this.fetchUser();
  }
  // Смена учётных данных перевыпускает пару токенов (security-политика
  // бэкенда — осознанный re-issue, НЕ правило «refresh не ротируется» из §10
  // про `/token/refresh`); персистим их, чтобы текущая сессия осталась живой.
  // Операции, меняющие юзера (email / 2FA), перечитывают профиль, чтобы
  // снапшот и сайдбар обновились.
  async changeEmailRequest(payload) {
    const res = await this.authedSend({
      method: "POST",
      path: ENDPOINTS.emailChangeRequest,
      body: { password: payload.password, newEmail: payload.newEmail }
    });
    return isErr(res) ? res : ok(void 0);
  }
  async changeEmailConfirm(payload) {
    const res = await this.authedSend({
      method: "POST",
      path: ENDPOINTS.emailChangeConfirm,
      body: { code: payload.code, newEmail: payload.newEmail }
    });
    if (isErr(res)) return res;
    this.persistTokens(res.value);
    this.setSnapshot(signedIn(await this.fetchUserOrNull()));
    return ok(void 0);
  }
  /**
   * Шаг 1 смены пароля: триггерит код подтверждения (email/totp). Новый пароль
   * НЕ отправляется — он летит только на confirm. Возвращает способ подтверждения
   * (+ маску почты и кулдаун ресенда для email). Ресенд = повторный вызов.
   */
  async requestPasswordChange() {
    const res = await this.authedSend({
      method: "POST",
      path: ENDPOINTS.passwordChangeRequest,
      body: {}
    });
    if (isErr(res)) return res;
    const confirmationType = res.value.confirmationType === "totp" ? "totp" : "email";
    const masked = confirmationType === "email" ? res.value.maskedEmail : void 0;
    const confirmation = {
      confirmationType,
      ...masked ? { maskedEmail: masked } : {},
      // Кулдаун ресенда — только email (у totp кода в почте нет). 60с как везде.
      ...confirmationType === "email" ? { resendAvailableAt: Date.now() + 6e4 } : {}
    };
    return ok(confirmation);
  }
  /** Шаг 2: новый пароль + код. На успехе бэк перевыпускает токены. */
  async confirmPasswordChange(payload) {
    const res = await this.authedSend({
      method: "POST",
      path: ENDPOINTS.passwordChangeConfirm,
      body: { newPassword: payload.newPassword, code: payload.code }
    });
    if (isErr(res)) return res;
    this.persistTokens(res.value);
    return ok(void 0);
  }
  /**
   * Загрузка аватара: обрезанный webp (base64) → multipart-поле `fileData`,
   * ИИ-модерация на бэке. Эндпоинт `POST /uploads/avatar` ещё не раскатан —
   * провизорно: 2xx = одобрено, отказ/ошибка летят ApiError'ом наверх. Формат
   * вердикта сверить при раскатке.
   */
  async uploadAvatar(imageBase64) {
    const form = new FormData();
    const bytes = Buffer.from(imageBase64, "base64");
    form.append("fileData", new Blob([bytes], { type: "image/webp" }), "avatar.webp");
    const res = await this.authedRaw({
      method: "POST",
      path: ENDPOINTS.avatarUpload,
      body: form
    });
    if (isErr(res)) return res;
    return ok(void 0);
  }
  async totpEnable() {
    return this.authedSend({
      method: "POST",
      path: ENDPOINTS.totpEnable,
      body: {}
    });
  }
  async totpConfirm(payload) {
    const res = await this.authedSend({
      method: "POST",
      path: ENDPOINTS.totpConfirm,
      body: { code: payload.code }
    });
    if (isErr(res)) return res;
    this.persistTokens(res.value);
    this.setSnapshot(signedIn(await this.fetchUserOrNull()));
    return ok({ backupCodes: [...res.value.backupCodes] });
  }
  async totpDisable(payload) {
    const res = await this.authedSend({
      method: "POST",
      path: ENDPOINTS.totpDisable,
      body: { code: payload.code, password: payload.password }
    });
    if (isErr(res)) return res;
    this.persistTokens(res.value);
    this.setSnapshot(signedIn(await this.fetchUserOrNull()));
    return ok(void 0);
  }
  async getSessions() {
    const res = await this.authedSend({
      method: "GET",
      path: ENDPOINTS.sessions
    });
    if (isErr(res)) return res;
    return ok((res.value.items ?? []).map(mapSession));
  }
  async deleteSession(payload) {
    const res = await this.authedSend({
      method: "DELETE",
      path: `${ENDPOINTS.sessions}/${payload.id}`
    });
    return isErr(res) ? res : ok(void 0);
  }
  async deleteOtherSessions() {
    const res = await this.authedSend({
      method: "DELETE",
      path: `${ENDPOINTS.sessions}/others`
    });
    if (isErr(res)) return res;
    return ok({ deletedCount: res.value.deletedCount ?? 0 });
  }
  async getLoginHistory(payload) {
    const res = await this.authedSend({
      method: "GET",
      path: `${ENDPOINTS.loginHistory}?limit=${String(payload.limit)}&offset=${String(payload.offset)}`
    });
    if (isErr(res)) return res;
    return ok((res.value.items ?? []).map(mapLoginHistoryItem));
  }
  async createHandoff(payload) {
    const region = this.deps.getRegion() === "eu" ? "DE" : "RU";
    const body = payload.redirectPath === void 0 ? { target: "WEB_SITE", region } : { target: "WEB_SITE", region, redirectPath: payload.redirectPath };
    const res = await this.authedSend({
      method: "POST",
      path: ENDPOINTS.handoffCreate,
      body
    });
    if (isErr(res)) return res;
    return ok({ url: res.value.url });
  }
  async exchangeHandoff(code) {
    const res = await this.deps.http.send({
      method: "POST",
      path: ENDPOINTS.handoffExchange,
      body: { code }
    });
    if (isErr(res)) return res;
    const tokens = res.value.result;
    if (!tokens.accessToken || !tokens.refreshToken) {
      return {
        ok: false,
        error: { code: "INVALID_RESPONSE", message: "handoff exchange returned no tokens" }
      };
    }
    this.persistTokens(tokens);
    this.setSnapshot(signedIn(await this.fetchUserOrNull()));
    this.deps.logger.info("handoff exchange: signed in");
    return ok(void 0);
  }
  async logout(opts = {}) {
    if (!opts.silent) {
      const access = await this.getAccessToken();
      if (access) {
        const result = await this.deps.http.send({
          method: "POST",
          path: ENDPOINTS.profileLogout,
          bearer: access
        });
        if (isErr(result)) {
          this.deps.logger.warn("logout HTTP failed; wiping local tokens anyway", {
            code: result.error.code
          });
        }
      }
    }
    this.signOutLocally();
  }
  /**
   * Локальный выход: стираем токены/таймер/pending и бродкастим `signed-out`.
   * Общая концовка `logout` и рантайм-инвалидции сессии (refresh отозван) —
   * слушатель в auth.handlers по `signed-out` уводит main → auth.
   */
  signOutLocally() {
    this.deps.tokens.clearRefresh();
    this.deps.tokens.clearAccess();
    this.clearRefreshTimer();
    this.pendingLogin = null;
    this.pendingRegistration = null;
    this.setSnapshot(SIGNED_OUT);
  }
  async getCaptchaType(_action) {
    const response = await this.deps.http.send({
      method: "GET",
      path: ENDPOINTS.captchaType
    });
    if (isErr(response)) return response;
    const keyPair = this.deps.isStagingBackend() ? this.deps.captchaKeys.alpha : this.deps.captchaKeys.latest;
    const config = decodeCaptcha(response.value.result, keyPair);
    if ((config.type === "turnstile" || config.type === "smartcaptcha") && config.siteKey === "") {
      this.deps.logger.warn("captcha siteKey missing", {
        type: config.type,
        staging: this.deps.isStagingBackend()
      });
    }
    return ok(config);
  }
  async getAccessToken() {
    if (!this.deps.tokens.isAccessExpired()) {
      return this.deps.tokens.getAccess();
    }
    const refreshed = await this.refreshAccessToken();
    if (isErr(refreshed)) return null;
    return refreshed.value;
  }
  /**
   * Токен для запуска игры. Зеркалит `home.startGame` оригинала: пытаемся
   * освежить access, но СЕРВИС-сбой (5xx/сеть/таймаут) НЕ блокирует запуск —
   * отдаём последний известный токен, игровой сервер сам его провалидирует.
   * `null` только когда токена нет вовсе или бэкенд явно сказал «невалиден»
   * (401/403): соваться на сервер с мёртвым токеном бессмысленно, нужен
   * повторный вход. Лаунчер не должен мешать игроку зайти на сервер из-за
   * упавших сервисов (см. CLAUDE.md — отличается от getAccessToken, который
   * на сбое рефреша возвращает null).
   */
  async acquireLaunchToken() {
    const lastKnown = this.deps.tokens.getAccess() ?? this.deps.tokens.getPersistedAccess();
    const refresh = this.deps.tokens.getRefresh();
    if (!refresh) return lastKnown;
    const refreshed = await this.refreshAccessToken();
    if (isOk(refreshed)) return refreshed.value;
    if (refreshed.error.status === 401 || refreshed.error.status === 403) return null;
    return lastKnown;
  }
  /**
   * Реакция на 401/403 от ЛЮБОГО authed-запроса (хук `HttpClient`/`ModsApiClient`).
   * Только активная сессия — после разлогина / на экране Auth это no-op. Рефреш-first
   * (1:1 ориг axios-интерцептор): успех = access просто протух, сессия жива; явный
   * 401/403 → `refreshAccessToken` сам вызовет `signOutLocally`. Inflight-dedup
   * рефреша схлопывает «шторм» одновременных 401 в одну перекачку и один разлогин.
   */
  handleUnauthorized() {
    if (this.snapshot.state !== "signed-in") return;
    void this.refreshAccessToken().catch((cause) => {
      this.deps.logger.warn("handleUnauthorized: refresh threw", { cause: causeMessage(cause) });
    });
  }
  async refreshAccessToken() {
    const result = await this.runRefresh();
    if (isErr(result) && (result.error.status === 401 || result.error.status === 403) && this.snapshot.state === "signed-in") {
      this.deps.logger.info("refresh rejected as invalid while signed-in — signing out");
      this.signOutLocally();
    }
    return result;
  }
  async runRefresh() {
    if (this.inflightRefresh) {
      const cached = await this.inflightRefresh;
      if (isOk(cached)) return cached;
    }
    const refresh = this.deps.tokens.getRefresh();
    if (!refresh) {
      return { ok: false, error: { code: "HTTP_ERROR", message: "no refresh token", status: 401 } };
    }
    this.inflightRefresh = (async () => {
      const response = await this.deps.http.send({
        method: "POST",
        path: ENDPOINTS.tokenRefresh,
        body: { refreshToken: refresh }
      });
      if (isErr(response)) return response;
      const access = response.value.result.accessToken;
      this.deps.tokens.setAccess(access, Date.now() + DEFAULT_ACCESS_TTL_MS);
      this.scheduleRefresh(DEFAULT_ACCESS_TTL_MS);
      return ok(access);
    })();
    try {
      return await this.inflightRefresh;
    } finally {
      this.inflightRefresh = null;
    }
  }
  async fetchUser() {
    const response = await this.authedSend({
      method: "GET",
      path: ENDPOINTS.profile
    });
    if (isErr(response)) return response;
    const wire = response.value.user;
    return ok({
      id: String(wire.id),
      nickname: wire.login,
      email: wire.email,
      twoFactorEnabled: wire.isTwoFactorEnabled ?? wire.twoFactorEnabled ?? wire.totpEnabled ?? false,
      avatarUrl: wire.avatarUrl ?? null
    });
  }
  /**
   * Authed-транспорт: подставляет (авто-рефрешнутый) access как Bearer и один
   * раз повторяет запрос после 401. Возвращает СЫРОЕ тело — без `{ result }`.
   */
  async authedRaw(req) {
    const access = await this.getAccessToken();
    if (!access) {
      return { ok: false, error: { code: "HTTP_ERROR", message: "no access token", status: 401 } };
    }
    let res = await this.deps.http.send({ ...req, bearer: access });
    if (isErr(res) && res.error.status === 401) {
      const refreshed = await this.refreshAccessToken();
      if (isOk(refreshed)) {
        res = await this.deps.http.send({ ...req, bearer: refreshed.value });
      }
    }
    return res;
  }
  /** authedRaw + разворачивание `{ result }`-конверта (профиль/security-операции). */
  async authedSend(req) {
    const res = await this.authedRaw(req);
    if (isErr(res)) return res;
    return ok(res.value.result);
  }
  async fetchUserOrNull() {
    const result = await this.fetchUser();
    if (isErr(result)) return void 0;
    return result.value;
  }
  /**
   * Проверка сохранённого access через `token/verify` — зовётся на старте до
   * фоллбека на refresh (зеркалит старт оригинального лаунчера). Три исхода:
   *   - `'ok'` — токен жив;
   *   - `'invalid'` — бэк явно сказал 401/403, токен мёртв → фоллбек на refresh;
   *   - `'unreachable'` — 5xx/сеть/таймаут: сервисы лежат, но это НЕ приговор
   *     сессии. Только `'invalid'` ведёт к разлогину; `'unreachable'` пускает
   *     best-effort (см. doRestoreSession).
   */
  async tokenVerify() {
    const access = this.deps.tokens.getAccess();
    if (!access) return "invalid";
    const res = await this.deps.http.send({
      method: "POST",
      path: ENDPOINTS.tokenVerify,
      bearer: access
    });
    if (isOk(res)) return "ok";
    if (res.error.status === 401 || res.error.status === 403) return "invalid";
    return "unreachable";
  }
  persistTokens(tokens) {
    if (tokens.refreshToken) this.deps.tokens.setRefresh(tokens.refreshToken);
    if (tokens.accessToken) {
      this.deps.tokens.setAccess(tokens.accessToken, Date.now() + DEFAULT_ACCESS_TTL_MS);
      this.scheduleRefresh(DEFAULT_ACCESS_TTL_MS);
    }
  }
  scheduleRefresh(expiresInMs) {
    this.clearRefreshTimer();
    const delay = Math.max(1e3, expiresInMs - REFRESH_SKEW_MS);
    this.refreshTimer = setTimeout(() => {
      this.refreshAccessToken().catch((cause) => {
        this.deps.logger.warn("scheduled refresh threw", { cause: causeMessage(cause) });
      });
    }, delay);
  }
  clearRefreshTimer() {
    if (this.refreshTimer) {
      clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
  }
  /** Остановить фоновые таймеры — зовётся при shutdown приложения. */
  dispose() {
    this.clearRefreshTimer();
    this.listeners.clear();
  }
}

const encodeLoginBody = (payload, twoFaCode, trustedDeviceKey) => {
  return {
    login: payload.email,
    password: payload.password,
    validationKey: payload.captcha?.token ?? "",
    code: twoFaCode ?? null,
    // Галка «Чужой компьютер» — по ней бэк урезает TTL токена. На нашей стороне
    // эффекта нет (1:1 ориг).
    isForeignDevice: payload.foreignDevice,
    // Валидный trusted-device ключ заставляет бэкенд пропустить 2FA. Шлём на
    // каждой попытке (и первой, и на 2FA-сабмите) — как оригинал.
    ...trustedDeviceKey ? { rememberMeKey: trustedDeviceKey } : {},
    // Оригинал шлёт rememberMe ТОЛЬКО на 2FA-сабмите (его чекбокс жил на
    // 2FA-странице) явным boolean — держим wire 1:1.
    ...twoFaCode !== void 0 ? { rememberMe: payload.rememberMe } : {}
  };
};

const encodeRegisterBody = (payload) => {
  return {
    login: payload.nickname,
    email: payload.email,
    password: payload.password,
    validationKey: payload.captcha?.token ?? ""
  };
};

const encodeResetRequestBody = (payload) => {
  return {
    email: payload.email,
    validationKey: payload.captcha?.token ?? ""
  };
};

const pickKey = (fromBackend, fallback) => {
  if (fromBackend !== void 0 && fromBackend.length > 0) return fromBackend;
  return fallback;
};

const decodeCaptcha = (dto, fallback) => {
  if (dto.type === "none") return { type: "none" };
  if (dto.type === "turnstile") {
    return {
      type: "turnstile",
      siteKey: pickKey(dto.siteKey, fallback.turnstile),
      ...dto.theme ? { theme: dto.theme } : {}
    };
  }
  return {
    type: "smartcaptcha",
    siteKey: pickKey(dto.siteKey, fallback.smartcaptcha),
    ...dto.invisible !== void 0 ? { invisible: dto.invisible } : {}
  };
};

const extractErrorCode = (body) => {
  if (typeof body !== "object" || body === null) return void 0;
  const candidate = body.error;
  return typeof candidate === "number" ? candidate : void 0;
};

const extractMaskedEmail = (body) => {
  if (typeof body !== "object" || body === null) return void 0;
  const masked = body.payload?.maskedEmail;
  return typeof masked === "string" ? masked : void 0;
};

const mapSession = (w) => ({
  id: String(w.id),
  source: w.source ?? "",
  // Описательные поля бэк сейчас шлёт null — пропускаем (exactOptionalPropertyTypes),
  // UI деградирует к фолбэкам.
  ...w.displayName ? { displayName: w.displayName } : {},
  ...w.browser ? { browser: w.browser } : {},
  ...w.os ? { os: w.os } : {},
  ...w.deviceClass ? { deviceClass: w.deviceClass } : {},
  ...w.country ? { country: w.country } : {},
  ...w.city ? { city: w.city } : {},
  ...w.ip ? { ip: w.ip } : {},
  createdAt: w.createdAt,
  updatedAt: w.updatedAt,
  isCurrent: w.isCurrent ?? false,
  isForeignDevice: w.isForeignDevice ?? false,
  isTrustedDevice: w.isTrustedDevice ?? false
});

const mapLoginHistoryItem = (w) => ({
  id: String(w.id),
  ip: w.ip,
  ...w.country ? { country: w.country } : {},
  ...w.city ? { city: w.city } : {},
  createdAt: w.createdAt,
  ...w.hwid ? { hwid: w.hwid } : {},
  ...w.socialClub ? { socialClub: w.socialClub } : {}
});
