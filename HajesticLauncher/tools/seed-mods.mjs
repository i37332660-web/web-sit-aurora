/**
 * Seed the local mods catalogue from the real CDN, and pull every image the
 * entries reference into the local CDN tree so the mods pages render offline.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'D:/ShadowLaunch';
const CDN = path.join(ROOT, 'server/cdn/public/master/static');
const BRANCH = process.env.MODS_BRANCH ?? 'latest';
const BASE = `https://cdn.majestic-files.net/multiplayer/mods/${BRANCH}`;

const get = async (url) => {
  const res = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'MajesticPublicAgent' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
};

const mods = await get(`${BASE}/list.json`);
const categories = await get(`${BASE}/categories.json`);
console.log(`catalogue: ${mods.length} mods, ${categories.length} categories`);

fs.mkdirSync(path.join(ROOT, 'server/data'), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, 'server/data/mods.json'),
  JSON.stringify({ mods, categories, reactions: {} }, null, 2) + '\n',
  'utf8'
);

/* ---- pull every image the catalogue points at ----------------------- */
const urls = new Set();
const collect = (node) => {
  if (typeof node === 'string') {
    if (/^https?:\/\//.test(node) && /\.(webp|png|jpe?g|gif|svg)$/i.test(node)) urls.add(node);
    return;
  }
  if (Array.isArray(node)) return node.forEach(collect);
  if (node && typeof node === 'object') return Object.values(node).forEach(collect);
};
collect(mods);
console.log(`${urls.size} images referenced`);

// Everything under either CDN root is mirrored into `server/cdn/`, keeping the
// same layout so the local server serves it from identical paths.
const ROOTS = [
  { prefix: 'https://cdn.majestic-files.net/public/master/static/', dir: CDN },
  { prefix: 'https://cdn.majestic-files.net/', dir: path.join(ROOT, 'server/cdn') },
];
let saved = 0, skipped = 0, failed = 0;
for (const url of urls) {
  const root = ROOTS.find(r => url.startsWith(r.prefix));
  if (!root) { skipped++; continue; }
  const rel = decodeURIComponent(url.slice(root.prefix.length));
  const dest = path.join(root.dir, rel);
  if (fs.existsSync(dest)) { saved++; continue; }
  try {
    const res = await fetch(url, { redirect: 'follow' });
    if (!res.ok) { failed++; continue; }
    const buf = Buffer.from(await res.arrayBuffer());
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, buf);
    saved++;
    process.stdout.write('.');
  } catch { failed++; }
}
console.log(`\nimages: ${saved} local, ${skipped} off-CDN, ${failed} failed`);
