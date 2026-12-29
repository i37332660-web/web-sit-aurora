import { z } from "zod";
import { AUTH_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";

export const AuthUserSchema = z.object({
  id: z.string(),
  nickname: z.string(),
  email: z.string(),
  twoFactorEnabled: z.boolean(),
  avatarUrl: z.string().nullable()
});

export const TwoFaChallengeSchema = z.object({
  challengeId: z.string(),
  via: z.enum(["totp", "email"]),
  expiresAt: z.number(),
  // Опциональный замаскированный адрес из error-payload'а бэка — есть
  // только у варианта `email`. Опциональность держит wire-форму
  // совместимой с деплоями, которые его не возвращают.
  maskedEmail: z.string().optional(),
  // Кулдаун повторной отправки email-кода (только `via === 'email'`).
  resendAvailableAt: z.number().optional()
});

export const PendingEmailConfirmSchema = z.object({
  email: z.string(),
  resendAvailableAt: z.number()
});

export const AuthSnapshotSchema = z.union([
  z.object({ state: z.literal("restoring") }),
  z.object({ state: z.literal("signed-out") }),
  z.object({ state: z.literal("signed-in"), user: AuthUserSchema.optional() }),
  z.object({ state: z.literal("requires-2fa"), twoFa: TwoFaChallengeSchema }),
  z.object({
    state: z.literal("requires-email-confirm"),
    pendingEmail: PendingEmailConfirmSchema
  })
]);

export const CaptchaSolutionSchema = z.object({
  type: z.enum(["turnstile", "smartcaptcha"]),
  token: z.string()
});

export const CaptchaConfigSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("none") }),
  z.object({
    type: z.literal("turnstile"),
    siteKey: z.string(),
    theme: z.enum(["light", "dark"]).optional()
  }),
  z.object({
    type: z.literal("smartcaptcha"),
    siteKey: z.string(),
    invisible: z.boolean().optional()
  })
]);

export const SessionSchema = z.object({
  id: z.string(),
  source: z.string(),
  displayName: z.string().optional(),
  browser: z.string().optional(),
  os: z.string().optional(),
  deviceClass: z.string().optional(),
  country: z.string().optional(),
  city: z.string().optional(),
  ip: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
  isCurrent: z.boolean(),
  isForeignDevice: z.boolean(),
  isTrustedDevice: z.boolean()
});

export const LoginHistoryItemSchema = z.object({
  id: z.string(),
  ip: z.string(),
  country: z.string().optional(),
  city: z.string().optional(),
  createdAt: z.string(),
  hwid: z.string().optional(),
  socialClub: z.string().optional()
});

export const AuthContract = {
  /** Сбрасывает активную сессию и переключает окна main → auth. */
  logout: defineInvoke({
    channel: AUTH_CHANNELS.logout,
    input: z.void(),
    output: z.void()
  }),
  login: defineInvoke({
    channel: AUTH_CHANNELS.login,
    input: z.object({
      email: z.string().min(1),
      password: z.string().min(1),
      captcha: CaptchaSolutionSchema.optional(),
      // Чистые backend-флаги (см. LoginPayload): rememberMe → trusted-device на
      // 2FA-сабмите, foreignDevice → isForeignDevice (TTL токена). Токены
      // персистятся всегда.
      rememberMe: z.boolean(),
      foreignDevice: z.boolean()
    }),
    output: AuthSnapshotSchema
  }),
  confirm2FA: defineInvoke({
    channel: AUTH_CHANNELS.confirm2fa,
    input: z.object({
      challengeId: z.string().min(1),
      code: z.string().min(1)
    }),
    output: AuthSnapshotSchema
  }),
  /** Сбрасывает висящий 2FA-челлендж на main-стороне — см. AuthApi.cancelTwoFa. */
  cancelTwoFa: defineInvoke({
    channel: AUTH_CHANNELS.cancel2fa,
    input: z.void(),
    output: z.void()
  }),
  register: defineInvoke({
    channel: AUTH_CHANNELS.register,
    input: z.object({
      email: z.string().min(1),
      nickname: z.string().min(1),
      password: z.string().min(1),
      captcha: CaptchaSolutionSchema.optional()
    }),
    output: AuthSnapshotSchema
  }),
  registerCheckAvailability: defineInvoke({
    channel: AUTH_CHANNELS.registerCheckAvailability,
    // Поля опциональны: сабмит шлёт оба (блокируем шаг, если занято любое —
    // как ориг), а живая проверка по ходу ввода — по одному (логин ИЛИ почта),
    // чтобы не гонять заведомо невалидное соседнее поле. Бэк отвечает флагом на
    // каждое присланное. Хотя бы одно поле обязано присутствовать.
    input: z.object({ email: z.string().min(1).optional(), nickname: z.string().min(1).optional() }).refine((v) => v.email !== void 0 || v.nickname !== void 0, {
      message: "email or nickname required"
    }),
    output: z.object({ emailAvailable: z.boolean(), loginAvailable: z.boolean() })
  }),
  registerConfirmEmail: defineInvoke({
    channel: AUTH_CHANNELS.registerConfirmEmail,
    input: z.object({ code: z.string().min(1) }),
    output: AuthSnapshotSchema
  }),
  registerResendEmailCode: defineInvoke({
    channel: AUTH_CHANNELS.registerResendEmailCode,
    input: z.void(),
    output: z.object({ resendAvailableAt: z.number() })
  }),
  loginResendCode: defineInvoke({
    channel: AUTH_CHANNELS.loginResendCode,
    input: z.void(),
    output: z.object({ resendAvailableAt: z.number() })
  }),
  requestPasswordReset: defineInvoke({
    channel: AUTH_CHANNELS.requestPasswordReset,
    input: z.object({
      email: z.string().min(1),
      captcha: CaptchaSolutionSchema.optional()
    }),
    output: z.void()
  }),
  confirmPasswordReset: defineInvoke({
    channel: AUTH_CHANNELS.confirmPasswordReset,
    input: z.object({
      token: z.string().min(1),
      newPassword: z.string().min(8)
    }),
    output: z.void()
  }),
  getCurrentUser: defineInvoke({
    channel: AUTH_CHANNELS.getCurrentUser,
    input: z.void(),
    output: AuthUserSchema
  }),
  getAuthState: defineInvoke({
    channel: AUTH_CHANNELS.getAuthState,
    input: z.void(),
    output: AuthSnapshotSchema
  }),
  getCaptchaType: defineInvoke({
    channel: AUTH_CHANNELS.getCaptchaType,
    input: z.object({ action: z.enum(["login", "register", "reset"]) }),
    output: CaptchaConfigSchema
  }),
  changeEmailRequest: defineInvoke({
    channel: AUTH_CHANNELS.changeEmailRequest,
    input: z.object({ password: z.string().min(1), newEmail: z.string().min(1) }),
    output: z.void()
  }),
  changeEmailConfirm: defineInvoke({
    channel: AUTH_CHANNELS.changeEmailConfirm,
    input: z.object({ code: z.string().min(1), newEmail: z.string().min(1) }),
    output: z.void()
  }),
  // Шаг 1: триггерит код подтверждения (email/totp), новый пароль НЕ шлёт.
  // Ресенд email-кода — повторный вызов этого же. Подтверждение нужно всегда.
  requestPasswordChange: defineInvoke({
    channel: AUTH_CHANNELS.requestPasswordChange,
    input: z.void(),
    output: z.object({
      confirmationType: z.enum(["totp", "email"]),
      maskedEmail: z.string().optional(),
      resendAvailableAt: z.number().optional()
    })
  }),
  // Шаг 2: новый пароль + код.
  confirmPasswordChange: defineInvoke({
    channel: AUTH_CHANNELS.confirmPasswordChange,
    input: z.object({ newPassword: z.string().min(8), code: z.string().min(1) }),
    output: z.void()
  }),
  totpEnable: defineInvoke({
    channel: AUTH_CHANNELS.totpEnable,
    input: z.void(),
    output: z.object({ secret: z.string(), qrCodeBase64: z.string(), otpAuthUrl: z.string() })
  }),
  totpConfirm: defineInvoke({
    channel: AUTH_CHANNELS.totpConfirm,
    input: z.object({ code: z.string().min(1) }),
    output: z.object({ backupCodes: z.array(z.string()) })
  }),
  totpDisable: defineInvoke({
    channel: AUTH_CHANNELS.totpDisable,
    input: z.object({ code: z.string().min(1), password: z.string().min(1) }),
    output: z.void()
  }),
  getSessions: defineInvoke({
    channel: AUTH_CHANNELS.sessions,
    input: z.void(),
    output: z.array(SessionSchema)
  }),
  deleteSession: defineInvoke({
    channel: AUTH_CHANNELS.sessionDelete,
    input: z.object({ id: z.string().min(1) }),
    output: z.void()
  }),
  deleteOtherSessions: defineInvoke({
    channel: AUTH_CHANNELS.sessionsDeleteOthers,
    input: z.void(),
    output: z.object({ deletedCount: z.number() })
  }),
  getLoginHistory: defineInvoke({
    channel: AUTH_CHANNELS.loginHistory,
    input: z.object({ limit: z.number(), offset: z.number() }),
    output: z.array(LoginHistoryItemSchema)
  }),
  // image — обрезанный аватар как base64 webp. Потолок ~3 МБ бинаря: 512px webp
  // весит десятки КБ, всё крупнее — мусор/атака. Успех = модерация пройдена;
  // отказ прилетает IpcError'ом.
  uploadAvatar: defineInvoke({
    channel: AUTH_CHANNELS.uploadAvatar,
    input: z.object({ image: z.string().min(1).max(4e6) }),
    output: z.void()
  }),
  createHandoff: defineInvoke({
    channel: AUTH_CHANNELS.handoffCreate,
    input: z.object({ redirectPath: z.string().startsWith("/").max(256).optional() }),
    output: z.object({ url: z.url() })
  }),
  /** Бродкаст: летит на каждую смену снапшота AuthService. */
  onAuthState: defineEvent({
    channel: AUTH_CHANNELS.onAuthState,
    payload: AuthSnapshotSchema
  })
};
