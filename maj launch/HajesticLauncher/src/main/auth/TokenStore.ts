import { createHash } from "node:crypto";
import { causeMessage } from "../assets/assetCache";
import { decryptFallback, encryptFallback, isEncryptedFallback } from "./fallbackCrypto";

const REFRESH_KEY = "refresh_token";

const ACCESS_KEY = "access_token";

const TRUSTED_DEVICE_PREFIX = "trusted_device";

export class TokenStore {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  access = null;
  getRefresh() {
    return this.readPersisted(REFRESH_KEY);
  }
  setRefresh(token) {
    this.persist(REFRESH_KEY, token);
  }
  clearRefresh() {
    this.clearPersisted(REFRESH_KEY);
  }
  // -------- Access-токен (персистится ради verify на старте) --------
  getAccess() {
    return this.access ? this.access.token : null;
  }
  /** Access с диска — читается один раз на старте, до появления in-memory
   * снапшота, чтобы проверить сессию через `token/verify`. */
  getPersistedAccess() {
    return this.readPersisted(ACCESS_KEY);
  }
  setAccess(token, expiresAt) {
    this.access = { token, expiresAt };
    this.persist(ACCESS_KEY, token);
  }
  clearAccess() {
    this.access = null;
    this.clearPersisted(ACCESS_KEY);
  }
  isAccessExpired(skewMs = 3e4) {
    if (!this.access) return true;
    return Date.now() + skewMs >= this.access.expiresAt;
  }
  /**
   * Сброс in-memory access, диск НЕ трогаем. Нужен при смене региона: in-memory
   * access принадлежит старому бэкенду и должен умереть, а на диске под
   * scopedKey уже лежит access ЦЕЛЕВОГО бэкенда — он нужен verify-first restore
   * (см. CLAUDE.md §13). Грабли: backendId() внутри регион-листенера уже новый,
   * поэтому clearAccess там стёр бы целевой слот. Refresh держим только на
   * диске (scoped), так что его не трогаем — restoreSession прочитает слот
   * нового бэкенда сам.
   */
  dropInMemorySession() {
    this.access = null;
  }
  // -------- Trusted-device ключ (бэкенд пропускает 2FA, пока он валиден) --------
  // Бэкенд возвращает `rememberMeKey` на 2FA-подтверждённом логине; отправка
  // его на следующем логине помечает машину доверенной и пропускает
  // TOTP-запрос (1:1 с TRUSTED_KEY_<sha256(login)> оригинального лаунчера).
  // Намеренно НЕ чистится на logout — в этом весь смысл — и никогда не
  // участвует в transient-логике. В отличие от оригинала скоупим его на
  // бэкенд через `scopedKey`, чтобы staging-ключ не утёк на прод.
  getTrustedDeviceKey(login) {
    return this.readPersisted(this.trustedDeviceBase(login));
  }
  setTrustedDeviceKey(login, key) {
    this.persist(this.trustedDeviceBase(login), key);
  }
  trustedDeviceBase(login) {
    const digest = createHash("sha256").update(login.trim().toLowerCase()).digest("hex");
    return `${TRUSTED_DEVICE_PREFIX}__${digest}`;
  }
  // -------- Шифрованный персист на диск (safeStorage → AES-GCM фоллбек) --------
  persist(base, token) {
    const key = this.scopedKey(base);
    if (this.deps.secure.isAvailable()) {
      if (this.deps.secure.set(key, token)) {
        this.clearFallback(base);
        return;
      }
      this.deps.logger.warn("secureStorage write refused, falling back to AES-GCM", { key: base });
    }
    this.deps.prefs.set(key, encryptFallback(token));
    this.deps.prefs.set(this.flagKey(base), true);
    this.deps.logger.warn("token persisted via AES-GCM fallback", { key: base });
  }
  readPersisted(base) {
    if (this.deps.secure.isAvailable()) {
      const value = this.deps.secure.get(this.scopedKey(base));
      if (value !== null) return value;
    }
    return this.readFallback(base);
  }
  clearPersisted(base) {
    this.deps.secure.delete(this.scopedKey(base));
    this.clearFallback(base);
  }
  scopedKey(base) {
    return this.deps.backendId() === "staging" ? `${base}__staging` : base;
  }
  flagKey(base) {
    return this.scopedKey(`${base}__fallback`);
  }
  readFallback(base) {
    if (!this.deps.prefs.get(this.flagKey(base), false)) return null;
    const payload = this.deps.prefs.get(this.scopedKey(base), null);
    if (!isEncryptedFallback(payload)) return null;
    try {
      return decryptFallback(payload);
    } catch (cause) {
      this.deps.logger.error("fallback decrypt failed; wiping", { cause: causeMessage(cause) });
      this.clearFallback(base);
      return null;
    }
  }
  clearFallback(base) {
    this.deps.prefs.delete(this.scopedKey(base));
    this.deps.prefs.delete(this.flagKey(base));
  }
}
