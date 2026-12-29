import { useI18n } from "vue-i18n";

export const ERR = {
  badRequest: 1e3,
  fileTooLarge: 1305,
  tooManyRequests: 1315,
  invalidFormat: 6101,
  moderationRejected: 6102
};

export const useAvatarErrorMessage = () => {
  const { t } = useI18n();
  return (err) => {
    if (err === null || err.code === "ABORTED") return "";
    if (err.code === "NETWORK" || err.code === "TIMEOUT") return t("profile.errors.network");
    const body = typeof err.body === "object" && err.body !== null ? err.body : {};
    switch (body.error) {
      case ERR.fileTooLarge:
        return t("profile.avatar.errors.size");
      case ERR.tooManyRequests:
        return t("profile.avatar.errors.rateLimited");
      case ERR.invalidFormat:
        return t("profile.avatar.errors.invalidFormat");
      case ERR.moderationRejected:
        return t("profile.avatar.errors.moderation");
      case ERR.badRequest:
        return t("profile.avatar.errors.badRequest");
    }
    return t("profile.avatar.errors.upload");
  };
};
