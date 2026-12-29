/**
 * Pull the runtime art/sound assets into the local CDN tree.
 *
 * These files were never part of `old/out/` — the shipped launcher streams them
 * from cdn.majestic-files.net through its `cdn:` protocol handler. Every path is
 * recoverable from the sources, so they can be re-fetched.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'D:/ShadowLaunch';
const SRC = path.join(ROOT, 'src/renderer');
const CDN_OUT = path.join(ROOT, 'server/cdn/public/master/static');
const ORIGINS = [
  'https://cdn.majestic-files.net/public/master/static',
  'https://cdn.majestic-files.com/public/master/static',
];

/* ---- collect every asset path referenced in the sources ------------- */
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(vue|ts)$/.test(e.name)) out.push(p);
  }
  return out;
}

const paths = new Set();
for (const file of walk(SRC)) {
  const src = fs.readFileSync(file, 'utf8');
  for (const m of src.matchAll(/["'`](img\/[^"'`$]+|icons\/[^"'`$]+)["'`]/g)) paths.add(m[1]);
  // UI sounds live under the SOUND scope, i.e. /sounds/<path>
  for (const m of src.matchAll(/path:\s*["'](launcher\/[\w.]+\.ogg)["']/g)) paths.add(`sounds/${m[1]}`);
}

/* ---- expand the paths built from template literals ------------------ */
const PROJECTS = ['majestic', 'ro'];
const LANGS = ['en', 'de', 'es', 'pt', 'pl', 'ru', 'ua', 'uk', 'rs'];
const REGIONS = ['ru', 'eu', 'test'];

for (const p of PROJECTS) {
  paths.add(`icons/launcher/logos/${p}.svg`);
  paths.add(`icons/launcher/logos/inline/${p}.svg`);
  paths.add(`img/launcher/projects/games/${p}.webp`);
  paths.add(`img/launcher/projects/${p}.${p === 'majestic' ? 'webp' : 'svg'}`);
  paths.add(`img/launcher/projects/${p}.webp`);
  paths.add(`img/launcher/projects/${p}.svg`);
  // the auth background rotation — five plates per brand
  for (const n of [1, 2, 3, 4, 5]) paths.add(`img/launcher/auth/${p}/${n}.webp`);
}
for (const l of LANGS) paths.add(`icons/launcher/flags/${l}.svg`);
for (const r of REGIONS) paths.add(`icons/regions/${r}.svg`);
paths.add('img/launcher/updater.webp');

// per-server icons: the slug is the server name, lower-cased, spaces to '_'
const slugFile = path.join(path.dirname(new URL(import.meta.url).pathname.slice(1)), 'server-slugs.json');
if (fs.existsSync(slugFile)) {
  for (const slug of JSON.parse(fs.readFileSync(slugFile, 'utf8'))) {
    paths.add(`icons/launcher/server-icons/${slug}.svg`);
  }
}

// drop anything still holding an unexpanded `${…}`
for (const raw of [...paths]) if (raw.includes('${') || raw.includes('`')) paths.delete(raw);

const list = [...paths].sort();
console.log(`${list.length} asset paths referenced by the sources`);

/* ---- fetch ---------------------------------------------------------- */
let ok = 0, cached = 0, missing = 0;
const failed = [];
for (const rel of list) {
  const dest = path.join(CDN_OUT, rel);
  if (fs.existsSync(dest)) { cached++; continue; }
  let saved = false;
  for (const origin of ORIGINS) {
    try {
      const res = await fetch(`${origin}/${encodeURI(rel)}`, { redirect: 'follow' });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length === 0) continue;
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
      saved = true;
      break;
    } catch { /* try the mirror */ }
  }
  if (saved) { ok++; process.stdout.write('.'); }
  else { missing++; failed.push(rel); process.stdout.write('x'); }
}
console.log(`\nnew ${ok}, already present ${cached}, unavailable ${missing}`);
if (failed.length) {
  fs.writeFileSync('missing-assets.txt', failed.join('\n') + '\n');
  console.log('unavailable:\n  ' + failed.join('\n  '));
}
