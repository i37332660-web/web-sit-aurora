export const CDN_CSP_HOSTS = ["https://*.majestic-files.net", "https://*.majestic-files.com"];

export const CF = "https://challenges.cloudflare.com";

export const YC = "https://smartcaptcha.yandexcloud.net";

export const YRU = "https://smartcaptcha.cloud.yandex.ru";

export const YASTATIC = "https://yastatic.net";

export const API_HOSTS = [
  "https://api.majestic-files.net",
  "https://api.majestic-files.com",
  "https://api-staging.majestic-files.com"
];

export const CSP_BY_ROLE = {
  updater: {
    connectSrc: ["'self'", "cdn:"],
    imgSrc: ["'self'", "data:", "app:", "blob:", "cdn:", ...CDN_CSP_HOSTS],
    fontSrc: ["'self'", "data:"],
    mediaSrc: ["'self'", "blob:", "cdn:"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    scriptSrc: ["'self'"],
    frameSrc: [],
    workerSrc: [],
    childSrc: []
  },
  auth: {
    connectSrc: ["'self'", "cdn:", ...CDN_CSP_HOSTS, CF, YC, YRU, YASTATIC, ...API_HOSTS],
    imgSrc: ["'self'", "data:", "app:", "media:", "cdn:", ...CDN_CSP_HOSTS, CF, YC, YRU, YASTATIC],
    fontSrc: ["'self'", "data:", ...CDN_CSP_HOSTS, YASTATIC],
    mediaSrc: ["'self'", "media:", "cdn:", ...CDN_CSP_HOSTS],
    styleSrc: ["'self'", "'unsafe-inline'"],
    scriptSrc: ["'self'", CF, YC, YRU, YASTATIC],
    frameSrc: [CF, YC, YRU],
    workerSrc: ["'self'", "blob:", CF, YC, YRU],
    childSrc: [CF, YC, YRU]
  },
  main: {
    connectSrc: ["'self'", "cdn:", ...CDN_CSP_HOSTS, CF, YC, ...API_HOSTS],
    imgSrc: ["'self'", "data:", "app:", "media:", "cdn:", ...CDN_CSP_HOSTS, CF, YC],
    fontSrc: ["'self'", "data:", ...CDN_CSP_HOSTS],
    mediaSrc: ["'self'", "media:", "cdn:", ...CDN_CSP_HOSTS],
    styleSrc: ["'self'", "'unsafe-inline'"],
    scriptSrc: ["'self'", CF, YC],
    frameSrc: [CF, YC],
    workerSrc: [],
    childSrc: []
  }
};

export function buildCspHeader(role, opts) {
  const a = CSP_BY_ROLE[role];
  const script = [...a.scriptSrc];
  const connect = [...a.connectSrc];
  if (opts.isDevelopment && opts.rendererDevServerOrigin) {
    script.push("'unsafe-eval'");
    connect.push(opts.rendererDevServerOrigin, opts.rendererDevServerOrigin.replace(/^http/, "ws"));
  }
  const directives = [
    `default-src 'self'`,
    `script-src ${script.join(" ")}`,
    `style-src ${a.styleSrc.join(" ")}`,
    `img-src ${a.imgSrc.join(" ")}`,
    `font-src ${a.fontSrc.join(" ")}`,
    `media-src ${a.mediaSrc.join(" ")}`,
    `connect-src ${connect.join(" ")}`,
    `frame-src ${a.frameSrc.length > 0 ? a.frameSrc.join(" ") : `'none'`}`
  ];
  if (a.childSrc.length > 0) directives.push(`child-src ${a.childSrc.join(" ")}`);
  if (a.workerSrc.length > 0) directives.push(`worker-src ${a.workerSrc.join(" ")}`);
  directives.push(`object-src 'none'`, `base-uri 'self'`, `form-action 'none'`);
  return directives.join("; ");
}

export function cspRoleFromPath(pathOrUrl) {
  const p = pathOrUrl.replace(/\\/g, "/");
  if (p.includes("/auth/")) return "auth";
  if (p.includes("/updater/")) return "updater";
  return "main";
}
