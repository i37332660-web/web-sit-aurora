import { useI18n } from "vue-i18n";

export const ERR = {
  emailAlreadyUsed: 1304,
  tooManyRequests: 1315,
  userInvalidTwoFactor: 4003,
  invalidPassword: 4006,
  invalidTOTPCode: 4018,
  passwordChangeConfirmationRequired: 4024,
  passwordChangeCodeInvalid: 4025,
  passwordChangeCodeExpired: 4026
};

export const useProfileErrorMessage = () => {
  const { t } = useI18n();
  return (err) => {
    if (err === null || err.code === "ABORTED") return "";
    if (err.code === "NETWORK" || err.code === "TIMEOUT") return t("profile.errors.network");
    const body = typeof err.body === "object" && err.body !== null ? err.body : {};
    switch (body.error) {
      case ERR.invalidPassword:
        return t("profile.errors.invalidPassword");
      case ERR.userInvalidTwoFactor:
      case ERR.invalidTOTPCode:
      case ERR.passwordChangeCodeInvalid:
        return t("profile.errors.invalidCode");
      case ERR.passwordChangeCodeExpired:
      case ERR.passwordChangeConfirmationRequired:
        return t("profile.errors.codeExpired");
      case ERR.emailAlreadyUsed:
        return t("profile.errors.emailTaken");
      case ERR.tooManyRequests:
        return t("profile.errors.rateLimited");
    }
    return t("profile.errors.generic");
  };
};
