export const RECOVERY_RU = "https://forms.yandex.ru/cloud/686fa08cf47e73565462de32/";

export const RECOVERY_EU_PL = "https://docs.google.com/forms/d/e/1FAIpQLSeUGH1-TplOnftLvG5DgKxcg-hvOZ10AYe3gr5TPxjxbM9uDw/viewform";

export const RECOVERY_EU_DE = "https://docs.google.com/forms/d/e/1FAIpQLSdZleN2Pw5AR_cWpaE3sKZJijycyXwLy82WO_aafYlcl2mBrA/viewform";

export function accountRecoveryOptions(region, locale) {
  if (region !== "eu") return [{ url: RECOVERY_RU }];
  if (locale === "pl") return [{ url: RECOVERY_EU_PL }];
  if (locale === "de") return [{ url: RECOVERY_EU_DE }];
  return [
    { url: RECOVERY_EU_PL, label: "Polski" },
    { url: RECOVERY_EU_DE, label: "Deutsch" }
  ];
}

export const LEGAL_LINKS_RU = {
  userAgreement: "https://majestic-rp.ru/user-agreement-2.pdf",
  privacyPolicy: "https://majestic-rp.ru/privacy.pdf"
};

export const LEGAL_LINKS_EU = {
  userAgreement: "https://gta5majestic.com/eu-eula.pdf",
  privacyPolicy: "https://gta5majestic.com/eu-privacy-policy.pdf"
};

export function legalLinks(locale) {
  return locale === "ru" ? LEGAL_LINKS_RU : LEGAL_LINKS_EU;
}

export const RO_LINKS = {
  deposit: "https://russia.online/donate",
  wiki: "https://wiki.majestic-rp.ru/ru",
  forum: "https://forum.majestic-rp.ru/",
  discord: "https://discord.gg/russiaonline",
  cabinet: "https://id.majestic-rp.ru/",
  merch: "https://majestic.store/"
};

export const SITE_LINKS = {
  majestic: {
    ru: {
      deposit: "https://id.majestic-rp.ru/",
      wiki: "https://wiki.majestic-rp.ru/ru",
      forum: "https://forum.majestic-rp.ru/",
      discord: "https://discord.com/invite/majestic",
      cabinet: "https://id.majestic-rp.ru/",
      merch: "https://majestic.store/"
    },
    eu: {
      deposit: "https://id.gta5majestic.com/",
      wiki: "https://wiki.gta5majestic.com/en",
      forum: "https://forum.gta5majestic.com/",
      discord: "https://discord.com/invite/gta5majestic",
      cabinet: "https://id.gta5majestic.com/",
      // Мерча на EU нет — Тимур попросил скрыть кнопку для еушников.
      merch: null
    }
  },
  ro: { ru: RO_LINKS, eu: RO_LINKS }
};

export function linkRegion(region) {
  return region === "eu" ? "eu" : "ru";
}

export function resolveSiteLinks(project, region) {
  return SITE_LINKS[project ?? "majestic"][linkRegion(region)];
}

export const CRASH_LINKS = {
  majestic: {
    faq: "https://forum.majestic-rp.ru/threads/chasto-zadavayemyye-voprosy.495062/",
    support: "https://discord.com/channels/530693013622489088/696711470783922247"
  },
  ro: {
    faq: "https://forum.majestic-rp.ru/threads/chasto-zadavayemyye-voprosy.495062/",
    support: "https://discord.com/channels/530693013622489088/696711470783922247"
  }
};

export function crashLinks(project) {
  return CRASH_LINKS[project ?? "majestic"];
}
