/**
 * Second rename pass: also covers `.vue` files (their `<script setup>` block)
 * and tidies the `X as X` import specifiers a rename can leave behind.
 */
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';
import { renameProject, collectFiles } from './rename.mjs';
import { declaredNames } from './lib.mjs';

const bundles = [
  'D:/ShadowLaunch/old/out/main/index.js',
  'D:/ShadowLaunch/old/out/renderer/assets/global-tzvYTt8X.js',
  'D:/ShadowLaunch/old/out/renderer/assets/useFocusTrap-CRACehu9.js',
  'D:/ShadowLaunch/old/out/renderer/assets/main-Bc7_6smO.js',
  'D:/ShadowLaunch/old/out/renderer/assets/auth-IWuwadwq.js',
  'D:/ShadowLaunch/old/out/renderer/assets/UiDownloadStats-FwUTHi4U.js',
];

const bases = new Set(['err', 'error', 'container', 'session', 'opts', 'path', 'result', 'value', 'data',
  'res', 'req', 'url', 'id', 'state', 'name', 'key', 'index', 'item', 'node', 'el', 'ctx', 'props', 'emit',
  'slots', 'ref', 'store', 'api', 'app', 'win', 'logger', 'deps', 'signal', 'cb', 'fn', 'q', 'i', 's', 't',
  'n', 'e', 'p', 'v', 'x', 'y', 'w', 'h', 'nextTick', 'toValue', 'watch', 'computed']);
for (const b of bundles) {
  const src = fs.readFileSync(b, 'utf8');
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true });
  for (const st of ast.body) for (const nm of declaredNames(st)) bases.add(nm.replace(/\$\d+$/, ''));
}

// --- rename in .ts files ------------------------------------------------
const tsFiles = collectFiles('D:/ShadowLaunch/src', ['.ts']);
const rep1 = renameProject(tsFiles, { knownBases: bases });

// --- rename inside <script setup> of .vue files --------------------------
const vueFiles = collectFiles('D:/ShadowLaunch/src', ['.vue']);
const tmpDir = path.join(process.cwd(), '.vue-tmp');
fs.mkdirSync(tmpDir, { recursive: true });
let rep2 = 0;
for (const f of vueFiles) {
  const raw = fs.readFileSync(f, 'utf8');
  const m = /^<script setup>\n([\s\S]*?)\n<\/script>/m.exec(raw);
  if (!m) continue;
  const tmp = path.join(tmpDir, path.basename(f) + '.mjs');
  fs.writeFileSync(tmp, m[1], 'utf8');
  const r = renameProject([tmp], { knownBases: bases });
  if (r.length) {
    const renamed = fs.readFileSync(tmp, 'utf8');
    let out = raw.slice(0, m.index) + '<script setup>\n' + renamed + '\n</script>' + raw.slice(m.index + m[0].length);
    // the template references the same bindings, so it has to follow the script
    const pairs = (r[0].split(': ')[1] ?? '').split(', ').filter(Boolean).map(p => p.split('->'));
    const head = out.slice(0, out.indexOf('</' + 'script>'));
    let tail = out.slice(out.indexOf('</' + 'script>'));
    for (const [from, to] of pairs) tail = tail.replace(new RegExp(`\\b${from}\\b`, 'g'), to);
    fs.writeFileSync(f, head + tail, 'utf8');
    rep2++;
  }
  fs.rmSync(tmp, { force: true });
}
fs.rmSync(tmpDir, { recursive: true, force: true });

// --- collapse `X as X` -------------------------------------------------
let tidied = 0;
for (const f of [...tsFiles, ...vueFiles]) {
  const src = fs.readFileSync(f, 'utf8');
  const out = src.replace(/\b(\w+) as \1\b/g, '$1');
  if (out !== src) { fs.writeFileSync(f, out, 'utf8'); tidied++; }
}

console.log(`renamed: ${rep1.length} ts, ${rep2} vue; import specifiers tidied in ${tidied} files`);
