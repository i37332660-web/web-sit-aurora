import { computed } from "vue";
import { email } from "zod";

export const SPECIAL_CHARS = /[!@#$%^&*~()_+=[\]{};':"\\|,.<>/?-]/;

export const INVISIBLE_CHARS = /[\u200B-\u200F\u2060\uFEFF]/g;

export function normalizeFieldInput(value) {
  return value.replace(INVISIBLE_CHARS, "").trim();
}

export const passwordRules = [
  { key: "min8", label: (t) => t("auth.passwordRules.minLength"), test: (v) => v.length >= 8 },
  { key: "upper", label: (t) => t("auth.passwordRules.upperCase"), test: (v) => /[A-Z]/.test(v) },
  { key: "lower", label: (t) => t("auth.passwordRules.lowerCase"), test: (v) => /[a-z]/.test(v) },
  {
    key: "special",
    label: (t) => t("auth.passwordRules.specialChar"),
    test: (v) => SPECIAL_CHARS.test(v)
  }
];

export const emailRules = [
  {
    key: "email",
    label: (t) => t("auth.emailRules.valid"),
    test: (v) => email().safeParse(normalizeFieldInput(v)).success
  }
];

export const NICKNAME_CHARS = /^[A-Za-z0-9]+$/;

export const nicknameRules = [
  {
    key: "min4",
    label: (t) => t("auth.nicknameRules.minLength"),
    test: (v) => normalizeFieldInput(v).length >= 4
  },
  {
    key: "max20",
    label: (t) => t("auth.nicknameRules.maxLength"),
    test: (v) => normalizeFieldInput(v).length <= 20
  },
  {
    key: "charset",
    label: (t) => t("auth.nicknameRules.charset"),
    test: (v) => NICKNAME_CHARS.test(normalizeFieldInput(v))
  }
];

export function useInputError(opts) {
  return computed(() => {
    const value = opts.value();
    if (opts.focused() || value.length === 0) return false;
    if (opts.rules.some((rule) => !rule.test(value))) return true;
    return (opts.extraItems?.() ?? []).some((item) => item.tone === "warn");
  });
}
