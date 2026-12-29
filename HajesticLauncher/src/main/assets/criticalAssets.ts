const ICON_PATHS = {
  "arrow-down": "icons/launcher/nav/arrow-down.svg",
  "arrow-left": "icons/launcher/nav/arrow-left.svg",
  "arrow-right": "icons/launcher/nav/arrow-right.svg",
  "arrow-top": "icons/launcher/nav/arrow-top.svg",
  additional: "icons/launcher/ui/additional.svg",
  close: "icons/launcher/ui/close.svg",
  code: "icons/launcher/ui/code.svg",
  comment: "icons/launcher/ui/comment.svg",
  controls: "icons/launcher/ui/controls.svg",
  stats: "icons/launcher/ui/stats.svg",
  download: "icons/launcher/ui/download.svg",
  ip: "icons/launcher/ui/ip.svg",
  deposit: "icons/launcher/ui/deposit.svg",
  merch: "icons/launcher/ui/merch.svg",
  wiki: "icons/launcher/ui/wiki.svg",
  filter: "icons/launcher/ui/filter.svg",
  image: "icons/launcher/ui/image.svg",
  calendar: "icons/launcher/ui/calendar.svg",
  promo: "icons/launcher/ui/promo.svg",
  lock: "icons/launcher/ui/lock.svg",
  "lock-off": "icons/launcher/ui/lock-off.svg",
  mail: "icons/launcher/ui/mail.svg",
  phone: "icons/launcher/ui/phone.svg",
  edit: "icons/launcher/ui/edit.svg",
  copy: "icons/launcher/ui/copy.svg",
  devices: "icons/launcher/ui/devices.svg",
  disk: "icons/launcher/ui/disk.svg",
  history: "icons/launcher/ui/history.svg",
  logout: "icons/launcher/ui/logout.svg",
  link: "icons/launcher/ui/link.svg",
  minimize: "icons/launcher/ui/minimize.svg",
  maximize: "icons/launcher/ui/maximize.svg",
  restore: "icons/launcher/ui/restore.svg",
  search: "icons/launcher/ui/search.svg",
  trash: "icons/launcher/ui/trash.svg",
  user: "icons/launcher/ui/user.svg",
  visibility: "icons/launcher/ui/visibility.svg",
  "visibility-off": "icons/launcher/ui/visibility-off.svg",
  world: "icons/launcher/ui/world.svg",
  done: "icons/launcher/status/done.svg",
  heart: "icons/launcher/status/heart.svg",
  warning: "icons/launcher/status/warning.svg",
  lightning: "icons/launcher/ui/lightning.svg",
  "bp-multiplier": "img/panelMenu/battlePass/s2026/coin.svg",
  discord: "icons/launcher/social/discord.svg",
  telegram: "icons/launcher/social/telegram.svg",
  vk: "icons/launcher/social/vk.svg",
  youtube: "icons/launcher/social/youtube.svg",
  playback: "icons/launcher/media/playback.svg",
  gamepad: "icons/launcher/ui/gamepad.svg",
  news: "icons/launcher/ui/news.svg",
  discussion: "icons/launcher/ui/discussion.svg",
  mods: "icons/launcher/ui/mods.svg",
  settings: "icons/launcher/ui/settings.svg"
};

const LOGOS = [
  "icons/launcher/logos/majestic_id.svg",
  "icons/launcher/logos/authenticator.svg",
  "icons/launcher/logos/majestic.svg",
  "icons/launcher/logos/ro.svg",
  "icons/launcher/logos/inline/majestic.svg",
  "icons/launcher/logos/inline/ro.svg"
];

const AUTH_BGS = ["majestic", "ro"].flatMap(
  (brand) => [1, 2, 3, 4, 5].map((n) => `img/launcher/auth/${brand}/${String(n)}.webp`)
);

const ALWAYS_ARTS = ["img/launcher/updater.webp", ...AUTH_BGS];

const PROJECT_SELECT_ARTS = [
  "img/launcher/projects/games/majestic.webp",
  "img/launcher/projects/games/ro.webp",
  "img/launcher/projects/background.webp"
];

export function criticalAssetUrls(opts) {
  const paths = [...Object.values(ICON_PATHS), ...LOGOS, ...ALWAYS_ARTS];
  if (!opts.projectSelected) paths.push(...PROJECT_SELECT_ARTS);
  const base = opts.cdnBase.replace(/\/+$/, "");
  return [...new Set(paths)].map((path) => `${base}/${path.replace(/^\/+/, "")}`);
}
