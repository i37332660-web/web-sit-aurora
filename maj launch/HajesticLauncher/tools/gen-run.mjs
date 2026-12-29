import fs from 'node:fs';
import { generateMap, printMap } from './gen-map.mjs';
import { mainNames, mainOverrides } from './names-main.mjs';

/** Apply the hand-written corrections on top of a generated map. */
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

const raw = generateMap('main-Bc7_6smO.js', {
  skips: [[2549, 3721], [4245, 9465], [14231, 16782]],
  names: mainNames,
});
const map = applyOverrides(raw, mainOverrides);
fs.writeFileSync('map-main-renderer.mjs', printMap(map, 'mainRendererMap'));
console.log('written map-main-renderer.mjs —', map.length, 'entries');
const unnamed = map.filter(m => m.out && /\/lib\/|components\/[A-Za-z]+\.vue$/.test(m.out));
if (unnamed.length) { console.log('UNNAMED:'); unnamed.forEach(m => console.log('  ', m.out)); }
