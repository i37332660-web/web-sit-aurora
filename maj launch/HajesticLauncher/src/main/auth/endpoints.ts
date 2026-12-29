export const ENDPOINTS = {
  tokenVerify: "id/token/verify",
  tokenRefresh: "id/token/refresh",
  tokenLogin: "id/token/login",
  loginResendCode: "id/login/resend-code",
  registration: "id/registration",
  emailConfirmation: "id/email-confirmation",
  emailConfirmationResend: "id/email-confirmation/resend",
  registrationCheckAvailability: "id/registration/check-availability",
  passwordResetRequest: "id/password/reset/request",
  passwordResetConfirm: "id/password/reset/confirm",
  profile: "id",
  profileLogout: "id/logout",
  captchaType: "id/captcha-type",
  emailChangeRequest: "id/email/change/request",
  emailChangeConfirm: "id/email/change/confirm",
  passwordChangeRequest: "id/password/change/request",
  passwordChangeConfirm: "id/password/change/confirm",
  totpEnable: "id/totp/enable",
  totpConfirm: "id/totp/confirm",
  totpDisable: "id/totp/disable",
  sessions: "id/sessions",
  loginHistory: "id/login/history",
  handoffCreate: "id/handoff/create",
  handoffExchange: "id/handoff/exchange",
  // Не под `id/` — отдельный uploads-контроллер. На API ещё не раскатан.
  avatarUpload: "uploads/avatar"
};

export const API_ERRORS = {
  userEmailNotConfirmed: 4001,
  userTwoFactorRequired: 4002,
  loginConfirmationCodeRequired: 4012
};
