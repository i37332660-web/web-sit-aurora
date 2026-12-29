import { splitBundle, relImport } from './split.mjs';
import { mainMap } from './map-main.mjs';

const r = splitBundle({
  bundlePath: 'D:/ShadowLaunch/old/out/main/index.js',
  outRoot: 'D:/ShadowLaunch',
  map: mainMap,
  dryRun: process.argv.includes('--dry'),
});
console.log('modules:', r.modules.length);

const order = new Map(r.modules.map((m, i) => [m.out, i]));
const back = [];
for (const m of r.modules) {
  for (const [src, specs] of m.need) {
    if (!src.startsWith('.')) continue;
    const target = [...order.keys()].find(o => relImport(m.out, o, '.ts') === src);
    if (target && order.get(target) > order.get(m.out)) {
      back.push(`${m.out}  needs  ${target}   [${[...new Set(specs.map(s => s.local))].join(', ')}]`);
    }
  }
}
if (back.length) { console.log('\nBACKWARD IMPORTS (probable boundary errors):'); back.forEach(b => console.log('  ' + b)); }
else console.log('no backward imports');

const unres = new Map();
for (const e of r.emitted) if (e.unresolved) for (const u of e.unresolved) { if (!unres.has(u)) unres.set(u, []); unres.get(u).push(e.out); }
if (unres.size) { console.log('\nUNRESOLVED:'); for (const [k, v] of unres) console.log('  ', k, '->', v.join(', ')); }
