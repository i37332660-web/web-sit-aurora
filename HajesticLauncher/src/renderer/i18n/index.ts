import { createI18n } from "vue-i18n";
import ru from "../../i18n/launcher/ru.json";
import { languagesList } from "./languages";

/**
 * Russian ships in the entry chunk so the first paint never waits on a fetch;
 * every other locale is a lazily imported JSON chunk.
 */
export const i18n = createI18n({
  legacy: false,
  locale: "ru",
  fallbackLocale: "ru",
  messages: { ru: ru.launcher },
  missingWarn: false,
  fallbackWarn: false
});

const localeModules = import.meta.glob("../../i18n/launcher/*.json");

/** UI language codes whose JSON file is named differently. */
const LOCALE_FILE_ALIASES = {
  rs: "sr_Latn"
};

function localeJsonBasename(code) {
  return LOCALE_FILE_ALIASES[code] ?? code;
}

export const availableLocaleCodes = new Set(
  Object.keys(localeModules).flatMap((path) => {
    const file = path.slice(path.lastIndexOf("/") + 1).replace(/\.json$/, "");
    const codes = [file];
    for (const [uiCode, fileCode] of Object.entries(LOCALE_FILE_ALIASES)) {
      if (fileCode === file) codes.push(uiCode);
    }
    return codes;
  })
);

export const selectableLanguages = languagesList.filter(
  (l) => availableLocaleCodes.has(l.code)
);

export async function setLocale(nextLocale) {
  if (i18n.global.availableLocales.includes(nextLocale)) {
    i18n.global.locale.value = nextLocale;
    return;
  }
  const fileBasename = localeJsonBasename(nextLocale);
  const entry = Object.entries(localeModules).find(
    ([path]) => path.endsWith(`/${fileBasename}.json`)
  );
  if (!entry) {
    throw new Error(`i18n: no locale file found for "${nextLocale}"`);
  }
  const [, loader] = entry;
  const mod = await loader();
  i18n.global.setLocaleMessage(nextLocale, mod.default.launcher);
  i18n.global.locale.value = nextLocale;
}
