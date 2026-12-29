import { isErr, isOk, ok } from "../../shared/core/result";
import { causeMessage } from "../assets/assetCache";
import { API_ERRORS, ENDPOINTS } from "./endpoints";

const DEFAULT_ACCESS_TTL_MS = 60 * 60 * 1e3;

const REFRESH_SKEW_MS = 3e4;

const SIGNED_OUT = { state: "signed-out" };

const signedIn = (user) => user === void 0 ? { state: "signed-in" } : { state: "signed-in", user };
const failed = (message,status=501) => ({ok:false,error:{code:"AURORA_UNAVAILABLE",message,status}});
const mapAuroraUser = u => ({id:String(u.id),nickname:u.login??u.username??"",email:u.email??"",twoFactorEnabled:Boolean(u.twoFactor??u.twoFactorEnabled),avatarUrl:u.avatar??u.avatarUrl??null});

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
  pendingTwoFactorChallenge = null;
  pendingPasswordResetChallenge = null;
  pendingEmailChangeChallenge = null;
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
    this.clearRefreshTimer(); const r=await this.deps.aurora.getSession();
    if(isErr(r)){this.deps.logger.warn("Aurora session restore failed",{code:r.error.code});this.setSnapshot(SIGNED_OUT);return SIGNED_OUT;}
    if(!r.value.user){this.setSnapshot(SIGNED_OUT);return SIGNED_OUT;}
    this.setSnapshot({state:"signed-in",user:mapAuroraUser(r.value.user)});return this.snapshot;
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
    const r=await this.deps.aurora.send("POST","/api/login",{login:payload.email,password:payload.password});if(isErr(r))return r;
    if(r.value.pending?.challenge){this.pendingRegistration={challenge:String(r.value.pending.challenge),email:r.value.pending.email??payload.email};this.pendingLogin=null;this.setSnapshot({state:"requires-email-confirm",pendingEmail:{email:r.value.pending.email??payload.email,resendAvailableAt:Number(r.value.pending.resendAt)||Date.now()+60000}});return ok(this.snapshot);}
    if(r.value.twoFactor?.challenge){this.pendingLogin=null;this.pendingTwoFactorChallenge=String(r.value.twoFactor.challenge);this.setSnapshot({state:"requires-2fa",twoFa:{challengeId:this.pendingTwoFactorChallenge,via:"totp",expiresAt:Number(r.value.twoFactor.expiresAt)||Date.now()+300000}});return ok(this.snapshot);}
    const current=await this.deps.aurora.getSession();if(isErr(current)||!current.value.user)return isErr(current)?current:failed("Вход выполнен, но профиль Aurora не получен.",502);
    this.pendingLogin=null;this.setSnapshot({state:"signed-in",user:mapAuroraUser(current.value.user)});return ok(this.snapshot);
  }
  async confirm2FA(payload) {
    const challenge=this.pendingTwoFactorChallenge||payload.challengeId;if(!challenge)return failed("Нет активного запроса подтверждения 2FA.",409);
    const r=await this.deps.aurora.send("POST","/api/login-factor",{challenge,code:payload.code});if(isErr(r))return r;
    const current=await this.deps.aurora.getSession();if(isErr(current)||!current.value.user)return isErr(current)?current:failed("Не удалось восстановить сессию после 2FA.",502);
    this.pendingLogin=null;this.pendingTwoFactorChallenge=null;this.setSnapshot({state:"signed-in",user:mapAuroraUser(current.value.user)});return ok(this.snapshot);
  }
  async register(payload) {
    const r=await this.deps.aurora.send("POST","/api/register",{login:payload.nickname,email:payload.email,password:payload.password,repeatPassword:payload.password});if(isErr(r))return r;
    const p=r.value.pending;if(!p?.challenge)return failed("Сервер не вернул challenge регистрации.",502);
    this.pendingRegistration={challenge:String(p.challenge),email:p.email??payload.email};this.setSnapshot({state:"requires-email-confirm",pendingEmail:{email:p.email??payload.email,resendAvailableAt:Number(p.resendAt)||Date.now()+60000}});return ok(this.snapshot);
  }
  async registerCheckAvailability(input) {
    const body={};if(input.email)body.email=input.email;if(input.nickname)body.login=input.nickname;
    const r=await this.deps.aurora.send("POST","/api/register/check-availability",body);if(isErr(r))return r;
    return ok({emailAvailable:r.value.emailAvailable!==false,loginAvailable:r.value.loginAvailable!==false});
  }
  async registerConfirmEmail(payload) {
    const p=this.pendingRegistration;if(!p?.challenge)return failed("Нет ожидающей подтверждения регистрации.",409);
    const r=await this.deps.aurora.send("POST","/api/verify",{challenge:p.challenge,code:payload.code});if(isErr(r))return r;
    const current=await this.deps.aurora.getSession();if(isErr(current)||!current.value.user)return isErr(current)?current:failed("Почта подтверждена, но сессия не создана.",502);
    this.pendingRegistration=null;this.setSnapshot({state:"signed-in",user:mapAuroraUser(current.value.user)});return ok(this.snapshot);
  }
  async registerResendEmailCode() {
    const challenge=this.pendingRegistration?.challenge;if(!challenge)return failed("Нет ожидающего подтверждения регистрации.",409);
    const r=await this.deps.aurora.send("POST","/api/resend",{challenge});if(isErr(r))return r;
    if(r.value.challenge)this.pendingRegistration.challenge=String(r.value.challenge);
    return ok({resendAvailableAt:Number(r.value.resendAt)||Date.now()+60000});
  }
  async loginResendCode() { return failed("Повторная отправка email-кода 2FA пока не поддерживается Aurora.",501); }
  cancelTwoFa() {
    if (this.snapshot.state !== "requires-2fa") return;
    this.pendingLogin = null;
    this.pendingTwoFactorChallenge = null;
    this.setSnapshot(SIGNED_OUT);
  }
  async requestPasswordReset(payload) {
    const r=await this.deps.aurora.send("POST","/api/reset",{email:payload.email});if(isErr(r))return r;
    this.pendingPasswordResetChallenge=r.value.challenge?String(r.value.challenge):null;return ok(void 0);
  }
  async confirmPasswordReset(payload) {
    if(!this.pendingPasswordResetChallenge)return failed("Сначала запроси код восстановления пароля.",409);
    const r=await this.deps.aurora.send("POST","/api/verify",{challenge:this.pendingPasswordResetChallenge,code:payload.token,password:payload.newPassword,repeatPassword:payload.newPassword});if(isErr(r))return r;
    this.pendingPasswordResetChallenge=null;await this.deps.aurora.clearCookies();return ok(void 0);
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
    const r=await this.deps.aurora.send("POST","/api/email",{password:payload.password,email:payload.newEmail});if(isErr(r))return r;
    this.pendingEmailChangeChallenge=r.value.challenge?String(r.value.challenge):null;return ok(void 0);
  }
  async changeEmailConfirm(payload) {
    if(!this.pendingEmailChangeChallenge)return failed("Сначала запроси подтверждение нового адреса.",409);
    const r=await this.deps.aurora.send("POST","/api/verify",{challenge:this.pendingEmailChangeChallenge,code:payload.code});if(isErr(r))return r;
    this.pendingEmailChangeChallenge=null;await this.deps.aurora.clearCookies();this.signOutLocally();return ok(void 0);
  }
  async requestPasswordChange(){return failed("Смена пароля из профиля пока не подключена к Aurora.",501);}
  async confirmPasswordChange(_payload){return failed("Смена пароля из профиля пока не подключена к Aurora.",501);}
  async uploadAvatar(_imageBase64){return failed("Загрузка аватара пока не подключена к Aurora API.",501);}
  async totpEnable(){return failed("Экран включения TOTP пока не адаптирован для запроса пароля.",501);}
  async totpConfirm(_payload){return failed("Управление TOTP пока не подключено.",501);}
  async totpDisable(_payload){return failed("Управление TOTP пока не подключено.",501);}
  async getSessions(){return failed("Список сессий пока не подключён к лаунчеру.",501);}
  async deleteSession(_payload){return failed("Управление сессиями пока не подключено.",501);}
  async deleteOtherSessions(){return failed("Управление сессиями пока не подключено.",501);}
  async getLoginHistory(_payload){return failed("История входов пока не подключена.",501);}
  async createHandoff(_payload){return failed("Передача веб-сессии пока не подключена к Aurora.",501);}
  async exchangeHandoff(_code){return failed("Передача веб-сессии пока не подключена к Aurora.",501);}
  async logout(opts = {}) {
    if(!opts.silent){const r=await this.deps.aurora.send("POST","/api/logout",{});if(isErr(r))this.deps.logger.warn("Aurora logout failed",{code:r.error.code});}
    await this.deps.aurora.clearCookies();this.signOutLocally();
  }
  signOutLocally() {
    this.deps.tokens.clearRefresh();
    this.deps.tokens.clearAccess();
    this.clearRefreshTimer();
    this.pendingLogin = null;
    this.pendingRegistration = null;
    this.pendingTwoFactorChallenge = null;
    this.pendingPasswordResetChallenge = null;
    this.pendingEmailChangeChallenge = null;
    this.setSnapshot(SIGNED_OUT);
  }
  async getCaptchaType(_action){return ok({type:"none"});}
  async getAccessToken(){return null;}
  async acquireLaunchToken(){return null;}
  handleUnauthorized(){}
  async refreshAccessToken(){return failed("Aurora uses cookie sessions, not Majestic refresh tokens.",501);}
  async runRefresh(){return failed("Aurora uses cookie sessions, not Majestic refresh tokens.",501);}
  async fetchUser(){
    const r=await this.deps.aurora.getSession();if(isErr(r))return r;if(!r.value.user)return failed("Нет активной сессии Aurora.",401);return ok(mapAuroraUser(r.value.user));
  }
  async authedRaw(_req){return failed("Bearer-запросы Majestic не используются для Aurora.",501);}
  async authedSend(_req){return failed("Bearer-запросы Majestic не используются для Aurora.",501);}
  async tokenVerify(){const r=await this.deps.aurora.getSession();return isErr(r)?"unreachable":r.value.user?"ok":"invalid";}
  persistTokens(_tokens){}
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
