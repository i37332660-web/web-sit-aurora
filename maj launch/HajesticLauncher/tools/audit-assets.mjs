/**
 * Exact audit: every asset path the sources can request, checked against the
 * local CDN tree and — for anything missing — against the real CDN.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'D:/ShadowLaunch';
const CDN = path.join(ROOT, 'server/cdn/public/master/static');
const ORIGIN = 'https://cdn.majestic-files.net/public/master/static';

const wanted = new Set();

/* 1. the icon table — every `UiIcon name="…"` resolves through it */
const icons = fs.readFileSync(path.join(ROOT, 'src/renderer/components/ui/icons.ts'), 'utf8');
for (const m of icons.matchAll(/:\s*"(icons\/[^"]+)"/g)) wanted.add(m[1]);

/* 2. UI sounds */
const sounds = fs.readFileSync(path.join(ROOT, 'src/renderer/stores/sound.ts'), 'utf8');
for (const m of sounds.matchAll(/path:\s*"(launcher\/[\w.]+\.ogg)"/g)) wanted.add(`sounds/${m[1]}`);

/* 3. every literal path in the renderer */
const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(vue|ts)$/.test(e.name)) out.push(p);
  }
  return out;
};
for (const f of walk(path.join(ROOT, 'src/renderer'))) {
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/["'`](img\/[^"'`$]+|icons\/[^"'`$]+)["'`]/g)) wanted.add(m[1]);
}

/* 4. the template-literal paths, expanded */
const PROJECTS = ['majestic', 'ro'];
const LANGS = ['en', 'de', 'es', 'pt', 'pl', 'ru', 'uk', 'rs'];
const REGIONS = ['ru', 'eu', 'test'];
for (const p of PROJECTS) {
  wanted.add(`icons/launcher/logos/${p}.svg`);
  wanted.add(`icons/launcher/logos/inline/${p}.svg`);
  wanted.add(`img/launcher/projects/games/${p}.webp`);
  for (const n of [1, 2, 3, 4, 5]) wanted.add(`img/launcher/auth/${p}/${n}.webp`);
}
wanted.add('img/launcher/projects/majestic.webp');
wanted.add('img/launcher/projects/ro.svg');
for (const l of LANGS) wanted.add(`icons/launcher/flags/${l}.svg`);
for (const r of REGIONS) wanted.add(`icons/regions/${r}.svg`);
wanted.add('img/launcher/updater.webp');

/* 5. per-server icons, from whatever the local masterlist serves */
const serversFile = path.join(ROOT, 'server/data/servers.json');
if (fs.existsSync(serversFile)) {
  for (const s of JSON.parse(fs.readFileSync(serversFile, 'utf8')).servers) {
    if (s.isTest) continue;
    wanted.add(`icons/launcher/server-icons/${s.name.toLowerCase().split(' ').join('_')}.svg`);
  }
}

const list = [...wanted].filter(p => !p.includes('${')).sort();
const missing = list.filter(p => !fs.existsSync(path.join(CDN, p)));

console.log(`referenced ${list.length}, present ${list.length - missing.length}, missing ${missing.length}`);
if (!missing.length) process.exit(0);

console.log('\nfetching the missing ones…');
const gone = [];
for (const rel of missing) {
  try {
    const res = await fetch(`${ORIGIN}/${encodeURI(rel)}`, { redirect: 'follow' });
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length) {
        fs.mkdirSync(path.dirname(path.join(CDN, rel)), { recursive: true });
        fs.writeFileSync(path.join(CDN, rel), buf);
        console.log('  + ' + rel);
        continue;
      }
    }
    gone.push(`${rel}  (HTTP ${res.status})`);
  } catch (e) {
    gone.push(`${rel}  (${e.message})`);
  }
}
if (gone.length) {
  console.log('\nnot on the CDN either:');
  for (const g of gone) console.log('  - ' + g);
}
