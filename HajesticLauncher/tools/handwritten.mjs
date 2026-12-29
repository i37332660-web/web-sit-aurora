/**
 * Re-applies the parts of the tree that cannot be sliced out of the bundle:
 * the preload entry (its channel table is shared code, deduplicated here), the
 * i18n loader (`import.meta.glob` leaves no trace in the output), and the
 * environment-overridable backend origins.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = 'D:/ShadowLaunch';
const OLD = path.join(ROOT, 'old/out');
const w = (rel, body) => {
  const p = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, body, 'utf8');
};
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const patch = (rel, pairs) => {
  let s = read(rel);
  for (const [from, to] of pairs) {
    if (!s.includes(from)) { console.log(`  !! ${rel}: pattern not found -> ${from.slice(0, 60)}`); continue; }
    s = s.split(from).join(to);
  }
  fs.writeFileSync(path.join(ROOT, rel), s, 'utf8');
};

/* ---------------- shared IPC bridge helpers ------------------------- */

w('src/shared/ipc/envelope.ts', `/** Envelope guard for the \`Result\` shape every IPC handler replies with. */
export function isIpcResult(x) {
  if (typeof x !== "object" || x === null) return false;
  const okFlag = x.ok;
  if (typeof okFlag !== "boolean") return false;
  if (okFlag) return "value" in x;
  return "error" in x;
}
`);

w('src/shared/ipc/bridge.ts', `/**
 * \`contextBridge\` cannot carry a structured error across the boundary — only a
 * plain \`Error\` survives. So the preload encodes the IPC error payload into the
 * message behind a marker prefix and the renderer decodes it back into a typed
 * error. Both sides share the marker from here.
 */
export const BRIDGE_ERROR_PREFIX = "__IPC_ERR__:";

export function makeBridgeError(code, message, details) {
  const payload = JSON.stringify({ code, message, details });
  return new Error(\`\${BRIDGE_ERROR_PREFIX}\${payload}\`);
}
`);

/* ---------------- preload ------------------------------------------- */

w('src/preload/ipc.ts', `import { ipcRenderer } from "electron";
import { makeBridgeError } from "../shared/ipc/bridge";
import { isIpcResult } from "../shared/ipc/envelope";
import { IpcErrorCode } from "../shared/ipc/errors";

export async function invokeIpc(channel, payload) {
  const raw = await ipcRenderer.invoke(channel, payload);
  if (!isIpcResult(raw)) {
    throw makeBridgeError(
      IpcErrorCode.InvalidResponse,
      \`IPC \${channel}: response did not match Result envelope\`,
      void 0
    );
  }
  if (raw.ok) return raw.value;
  throw makeBridgeError(raw.error.code, raw.error.message, raw.error.details);
}

export function subscribeIpc(channel, cb) {
  const listener = (_event, payload) => {
    cb(payload);
  };
  ipcRenderer.on(channel, listener);
  return () => {
    ipcRenderer.off(channel, listener);
  };
}
`);

const preloadSrc = fs.readFileSync(path.join(OLD, 'preload/index.cjs'), 'utf8');
const apiBody = preloadSrc.slice(preloadSrc.indexOf('const api = {')).replace(/\/\/# sourceMappingURL.*\n?/, '');
w('src/preload/index.ts', `import { contextBridge } from "electron";
import {
  APP_CHANNELS,
  AUTH_CHANNELS,
  CRASH_CHANNELS,
  DEVELOPER_CHANNELS,
  DOWNLOADS_CHANNELS,
  GAME_CHANNELS,
  GAME_FOLDER_CHANNELS,
  GAME_INSTALL_CHANNELS,
  MAINTENANCE_CHANNELS,
  MASTERLIST_CHANNELS,
  MODS_CHANNELS,
  NEWS_CHANNELS,
  PROJECT_CHANNELS,
  PROTOCOL_CHANNELS,
  STORAGE_CHANNELS,
  SYSTEM_CHANNELS,
  UPDATER_CHANNELS
} from "../shared/ipc/channels";
import { invokeIpc, subscribeIpc } from "./ipc";

${apiBody.replace(/^electron\.contextBridge\./m, 'contextBridge.')}`);

/* ---------------- patcher worker ------------------------------------ */

w('src/main/patcher/patcherWorker.ts',
  fs.readFileSync(path.join(OLD, 'main/patcherWorker.js'), 'utf8').replace(/\/\/# sourceMappingURL.*\n?/, ''));

/* ---------------- backend origins ----------------------------------- */

w('src/shared/env/backends.ts', `/**
 * Backend origins, overridable from the environment.
 *
 * The shipped launcher hard-codes the production hosts. Keeping them behind
 * these helpers lets a local backend (see \`server/\`) stand in without touching
 * any call site: set MAJESTIC_API_BASE and friends before launching.
 */

function envBase(name) {
  const raw = process.env[name];
  return typeof raw === "string" && raw.length > 0 ? raw.replace(/\\/+$/, "") : null;
}

const API_OVERRIDE = envBase("MAJESTIC_API_BASE");
const MODS_OVERRIDE = envBase("MAJESTIC_MODS_API_BASE");
const CDN_OVERRIDE = envBase("MAJESTIC_CDN_BASE");
const MP_OVERRIDE = envBase("MAJESTIC_MP_BASE");

export const API_BASES = {
  main: API_OVERRIDE ?? "https://api.majestic-files.net",
  mirror: API_OVERRIDE ?? "https://api.majestic-files.com",
  staging: API_OVERRIDE ?? "https://api-staging.majestic-files.com"
};

export const MODS_API_BASES = {
  main: MODS_OVERRIDE ?? "https://mods.majestic-files.net/api",
  mirror: MODS_OVERRIDE ?? "https://mods.majestic-files.com/api"
};

export const MODS_STAGING_API_BASES = {
  main: MODS_OVERRIDE ?? "https://mods-staging.majestic-files.com/api",
  mirror: MODS_OVERRIDE ?? "https://mods-staging.majestic-files.com/api"
};

export const CDN_BASES = {
  main: CDN_OVERRIDE ?? "https://cdn.majestic-files.net",
  mirror: CDN_OVERRIDE ?? "https://cdn.majestic-files.com"
};

export const BRANCH_ACCESS_URL = MP_OVERRIDE
  ? \`\${MP_OVERRIDE}/api/public/git-access/verify\`
  : "https://mp.majestic-files.net/api/public/git-access/verify";

/** True when any override is active — the launcher is then talking to a local backend. */
export const USING_LOCAL_BACKEND = API_OVERRIDE !== null || CDN_OVERRIDE !== null;
`);

patch('src/main/di/buildContainer.ts', [
  ['    mainBase: "https://api.majestic-files.net",\n    mirrorBase: "https://api.majestic-files.com",\n    stagingBase: "https://api-staging.majestic-files.com",',
   '    mainBase: API_BASES.main,\n    mirrorBase: API_BASES.mirror,\n    stagingBase: API_BASES.staging,'],
]);
patch('src/main/di/buildContainer.ts', [['import { app', 'import { API_BASES } from "../../shared/env/backends";\nimport { app']]);

patch('src/main/gameFiles/GameFilesService.ts', [
  ['const BRANCH_ACCESS_URL = "https://mp.majestic-files.net/api/public/git-access/verify";\n', ''],
  ['    main: `https://cdn.majestic-files.net/multiplayer/client/${branch}/x64_win32/`,\n    mirror: `https://cdn.majestic-files.com/multiplayer/client/${branch}/x64_win32/`',
   '    main: `${CDN_BASES.main}/multiplayer/client/${branch}/x64_win32/`,\n    mirror: `${CDN_BASES.mirror}/multiplayer/client/${branch}/x64_win32/`'],
  ['import { net } from "electron";', 'import { net } from "electron";\nimport { BRANCH_ACCESS_URL, CDN_BASES } from "../../shared/env/backends";'],
]);

{
  let s = read('src/main/mods/ModsApiClient.ts');
  s = s.replace(/const MODS_API_BASES = \{[\s\S]*?\n\};\n\n?/, '');
  s = s.replace(/const MODS_STAGING_API_BASES = \{[\s\S]*?\n\};\n\n?/, '');
  s = s.replace('const LEGACY_MODS_CDN_BASE = "https://cdn.majestic-files.net/multiplayer/mods";',
    'const LEGACY_MODS_CDN_BASE = `${CDN_BASES.main}/multiplayer/mods`;');
  s = s.replace('import { net } from "electron";',
    'import { net } from "electron";\nimport { CDN_BASES, MODS_API_BASES, MODS_STAGING_API_BASES } from "../../shared/env/backends";');
  fs.writeFileSync(path.join(ROOT, 'src/main/mods/ModsApiClient.ts'), s, 'utf8');
}

/* ---------------- renderer CDN base --------------------------------- */

{
  let s = read('src/renderer/utils/cdn.ts');
  s = `/**
 * CDN origin. \`VITE_CDN_BASE\` lets a local backend (see \`server/\`) stand in for
 * the production CDN without touching any call site; it defaults to production.
 */
const CDN_BASE = (import.meta.env?.VITE_CDN_BASE ?? "https://cdn.majestic-files.net").replace(/\\/+$/, "");

` + s;
  s = s.replace('export const CDN_HOSTS = [\n  "https://cdn.majestic-files.net",', 'export const CDN_HOSTS = [\n  CDN_BASE,\n  "https://cdn.majestic-files.net",');
  s = s.split('() => "https://cdn.majestic-files.net/public/master/static"').join('() => `${CDN_BASE}/public/master/static`');
  s = s.split('() => "https://cdn.majestic-files.net/public/master/ugc"').join('() => `${CDN_BASE}/public/master/ugc`');
  fs.writeFileSync(path.join(ROOT, 'src/renderer/utils/cdn.ts'), s, 'utf8');
}

/* ---------------- i18n ---------------------------------------------- */

patch('src/renderer/i18n/languages.ts', [
  ['export const languagesList$1 = [', 'export const languagesList = ['],
  ['\nexport const languagesList = languagesList$1;\n', '\n'],
]);

w('src/renderer/i18n/index.ts', `import { createI18n } from "vue-i18n";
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
    const file = path.slice(path.lastIndexOf("/") + 1).replace(/\\.json$/, "");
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
    ([path]) => path.endsWith(\`/\${fileBasename}.json\`)
  );
  if (!entry) {
    throw new Error(\`i18n: no locale file found for "\${nextLocale}"\`);
  }
  const [, loader] = entry;
  const mod = await loader();
  i18n.global.setLocaleMessage(nextLocale, mod.default.launcher);
  i18n.global.locale.value = nextLocale;
}
`);

/* ---------------- HTML entry points --------------------------------- */

const html = (title, extraHead = '') => `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <!-- CSP \`<meta>\` инжектится при сборке плагином \`csp-meta\` из buildCspHeader() —
         единый источник с заголовочным CSP (см. src/shared/env/cspAllowlist.ts). -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
${extraHead}    <title>${title}</title>
    <script type="module" src="./main.ts"></script>
  </head>
  <body>
    <div id="app"></div>
  </body>
</html>
`;
w('src/renderer/main/index.html', html('Majestic Launcher'));
w('src/renderer/updater/index.html', html('Majestic Launcher'));
w('src/renderer/auth/index.html', html('Majestic Launcher · Sign In',
  `    <!-- Warm the captcha CDNs early (captcha loading was the flakiest part of
         the original launcher's release). preconnect, not preload — the unused
         provider would otherwise trigger an "unused preload" warning. -->
    <link rel="preconnect" href="https://challenges.cloudflare.com" crossorigin />
    <link rel="preconnect" href="https://smartcaptcha.yandexcloud.net" crossorigin />
`));

/* ---------------- renderer entry points ----------------------------- */

w('src/renderer/main/main.ts', `import { createPinia } from "pinia";
import { createApp } from "vue";
import VueVirtualScroller from "vue-virtual-scroller";
import { i18n } from "../i18n/index";
import App from "./App.vue";
import { router } from "./router/index";

import "vue-virtual-scroller/dist/vue-virtual-scroller.css";
import "swiper/css";
import "../assets/styles/global.css";
import "../assets/styles/download-stats.css";
import "../assets/styles/main.css";

const app = createApp(App);
app.use(VueVirtualScroller);
app.use(createPinia());
app.use(i18n);
app.use(router);
app.mount("#app");
`);

w('src/renderer/auth/main.ts', `import { createPinia } from "pinia";
import { createApp } from "vue";
import { i18n } from "../i18n/index";
import App from "./App.vue";
import { router } from "./router/index";

import "@vuepic/vue-datepicker/dist/main.css";
import "../assets/styles/global.css";
import "../assets/styles/auth.css";

const app = createApp(App);
app.use(createPinia());
app.use(i18n);
app.use(router);
app.mount("#app");
`);

w('src/renderer/updater/main.ts', `import { createPinia } from "pinia";
import { createApp } from "vue";
import { i18n } from "../i18n/index";
import App from "./App.vue";

import "../assets/styles/global.css";
import "../assets/styles/download-stats.css";

const app = createApp(App);
app.use(createPinia());
app.use(i18n);
app.mount("#app");
`);

/* ---------------- static assets ------------------------------------- */

const fontsDir = path.join(ROOT, 'src/renderer/assets/fonts');
fs.mkdirSync(fontsDir, { recursive: true });
for (const f of fs.readdirSync(path.join(OLD, 'renderer/assets')).filter(n => n.endsWith('.ttf'))) {
  fs.copyFileSync(path.join(OLD, 'renderer/assets', f), path.join(fontsDir, f.replace(/-[A-Za-z0-9_-]{8}\.ttf$/, '.ttf')));
}
{
  let s = read('src/renderer/assets/styles/global.css');
  s = s.replace(/\.?\/?(ProximaNova-[A-Za-z]+)-[A-Za-z0-9_-]{8}\.ttf/g, '../fonts/$1.ttf');
  fs.writeFileSync(path.join(ROOT, 'src/renderer/assets/styles/global.css'), s, 'utf8');
}
const pub = path.join(ROOT, 'src/renderer/public/images');
fs.mkdirSync(pub, { recursive: true });
fs.cpSync(path.join(OLD, 'renderer/images'), pub, { recursive: true });

console.log('hand-written sources re-applied');

/* ---------------- lazy route chunks --------------------------------- */

/**
 * Route-level code splitting survives the build only as chunk filenames.
 * Point them back at the components those chunks were built from.
 */
const LAZY_CHUNKS = {
  './index-BVLlNeX_.js': '../../pages/news/NewsSection.vue',
  './List-BpdGamKx.js': '../../pages/news/List.vue',
  './Details-C4GNKxKc.js': '../../pages/news/Details.vue',
};
{
  const rel = 'src/renderer/main/router/index.ts';
  let s = read(rel);
  s = s.replace(
    /__vitePreload\(\(\) => import\("([^"]+)"\)[\s\S]*?import\.meta\.url\)/g,
    (whole, chunk) => (LAZY_CHUNKS[chunk] ? `import(${JSON.stringify(LAZY_CHUNKS[chunk])})` : whole)
  );
  fs.writeFileSync(path.join(ROOT, rel), s, 'utf8');
}

console.log('lazy route imports rewired');

/* ---------------- updater gate -------------------------------------- */

patch('src/main/env/parseEnv.ts', [
  ['  const showUpdater = true;',
   '  // The shipped build always shows the updater window first. `MAJESTIC_SKIP_UPDATER=1`\n' +
   '  // goes straight to the auth/main window, which is what you want while developing.\n' +
   '  const showUpdater = process.env.MAJESTIC_SKIP_UPDATER !== "1";'],
]);

/* ---------------- local CDN origin ---------------------------------- */

/**
 * The `cdn:` protocol handler only fetches from the production CDN origins over
 * https. When MAJESTIC_CDN_BASE points at a local backend, that origin has to
 * join the allowlist — and it is served over plain http.
 */
patch('src/shared/env/cdn.ts', [
  ['export const CDN_HOSTS = [',
   'import { CDN_BASES } from "./backends";\n\nexport const CDN_HOSTS = [\n  CDN_BASES.main,\n  CDN_BASES.mirror,'],
]);
/* ---------------- archiver is ESM-only ------------------------------ */

/**
 * The bundle reaches `archiver` through `createRequire(import.meta.url)`, but
 * archiver 8 is a pure-ESM package: under Electron that `require()` throws
 * ERR_REQUIRE_ESM before the first window ever opens. The main bundle is ESM
 * itself, so a plain import is both correct and equivalent — the original call
 * ran at module load too.
 */
patch('src/main/crash/crashBundle.ts', [
  ['import { createRequire } from "node:module";\n', ''],
  ['\nconst requireFromHere = createRequire(import.meta.url);\n\nconst { ZipArchive } = requireFromHere("archiver");\n', ''],
  ['import { stat } from "node:fs/promises";', 'import { stat } from "node:fs/promises";\nimport { ZipArchive } from "archiver";'],
]);

/* ---------------- vue-virtual-scroller's own scoped rule ------------- */

/**
 * `.vue-recycle-scroller__resize-observer` is scoped inside the package's SFC,
 * so it carries a `data-v-*` of a component that has no counterpart in `src/`
 * and the global-CSS split drops it. The class is unique to that package.
 */
patch('src/renderer/assets/styles/main.css', [
  ['.vue-recycle-scroller {\n  position:relative\n}',
   '/* scoped inside vue-virtual-scroller\'s own SFC — kept global here, the class\n' +
   '   is unique to that package */\n' +
   '.vue-recycle-scroller__resize-observer {\n' +
   '  position:absolute;\n  top:0;\n  right:0;\n  bottom:0;\n  left:0;\n' +
   '  opacity:0;\n  pointer-events:none;\n  z-index:-1\n}\n\n' +
   '.vue-recycle-scroller {\n  position:relative\n}'],
]);

patch('src/main/assets/assetCache.ts', [
  ['  if (parsed.protocol !== "https:") return null;\n  if (!CDN_ORIGINS.has(parsed.origin)) return null;',
   '  // A local backend (MAJESTIC_CDN_BASE) is reachable over plain http; every\n' +
   '  // other origin must still be an allowlisted https CDN host.\n' +
   '  if (!CDN_ORIGINS.has(parsed.origin)) return null;\n' +
   '  if (parsed.protocol !== "https:" && !(USING_LOCAL_BACKEND && parsed.protocol === "http:")) return null;'],
  ['import { CDN_HOSTS, mirrorUrl } from "../../shared/env/cdn";',
   'import { USING_LOCAL_BACKEND } from "../../shared/env/backends";\nimport { CDN_HOSTS, mirrorUrl } from "../../shared/env/cdn";'],
]);
