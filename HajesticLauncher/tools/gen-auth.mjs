import fs from 'node:fs';
import { generateMap, printMap } from './gen-map.mjs';
import { authNames, authOverrides } from './names-auth.mjs';

function applyOverrides(map, overrides) {
  const out = [];
  for (const m of map) {
    const ov = overrides.find(o => o.match === m.out);
    if (!ov) { out.push(m); continue; }
    if (ov.drop) { out.push({ kind: 'skip', from: m.from, to: m.to }); continue; }
    if (ov.rename) { out.push({ ...m, out: ov.rename }); continue; }
    if (ov.split) { for (const s of ov.split) out.push({ ...s, exportAll: true }); continue; }
    out.push(m);
  }
  return out;
}
const raw = generateMap('auth-IWuwadwq.js', {
  skips: [[958, 13746]],
  names: authNames,
});
const map = applyOverrides(raw, authOverrides);
fs.writeFileSync('map-auth-renderer.mjs', printMap(map, 'authRendererMap'));
console.log('entries:', map.length);
map.filter(m => m.out && /\/lib\/|renderer\/components\/[A-Za-z]+\.vue$/.test(m.out)).forEach(m => console.log('  UNNAMED', m.out, m.from, m.to));
