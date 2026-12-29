import { emitRenderer, indexCss } from './emit-renderer.mjs';
import { globalMap } from './map-global.mjs';
import { useFocusTrapMap, uiDownloadStatsMap, indexChunkMap, listChunkMap, detailsChunkMap, updaterMap } from './map-shared-chunks.mjs';
import { VENDOR, VENDOR_BY_TARGET } from './vendor.mjs';

let mainMap = [], authMap = [];
try { ({ mainRendererMap: mainMap } = await import('./map-main-renderer.mjs')); } catch { }
try { ({ authRendererMap: authMap } = await import('./map-auth-renderer.mjs')); } catch { }

const chunkMaps = {
  'global-tzvYTt8X.js': globalMap,
  'useFocusTrap-CRACehu9.js': useFocusTrapMap,
  'UiDownloadStats-FwUTHi4U.js': uiDownloadStatsMap,
  'index-BVLlNeX_.js': indexChunkMap,
  'List-BpdGamKx.js': listChunkMap,
  'Details-C4GNKxKc.js': detailsChunkMap,
  'updater-Dy7YVQQ4.js': updaterMap,
};
if (mainMap.length) chunkMaps['main-Bc7_6smO.js'] = mainMap;
if (authMap.length) chunkMaps['auth-IWuwadwq.js'] = authMap;

const cssIndex = indexCss([
  'global-DIcDoNTF.css', 'useFocusTrap-Bt8Kax9a.css', 'UiDownloadStats-BvnJ7IAg.css',
  'main-DcEa8yQB.css', 'auth-CUFLGGSS.css', 'updater-JhTZqqV-.css',
  'List-ofQFsa10.css', 'Details-hK2wgfw7.css',
]);
console.log('css scopes indexed:', cssIndex.byScope.size);

const r = emitRenderer({ chunkMaps, cssIndex, vendor: VENDOR, vendorByTarget: VENDOR_BY_TARGET, dryRun: process.argv.includes('--dry') });
console.log('modules emitted:', r.written.length);

const un = new Map();
for (const w of r.written) for (const u of (w.unresolved ?? [])) { if (!un.has(u)) un.set(u, []); un.get(u).push(w.out); }
if (un.size) {
  console.log('\nUNRESOLVED (' + un.size + '):');
  for (const [k, v] of [...un].sort()) console.log(`  ${k}  <- ${v.length > 3 ? v.slice(0, 3).join(', ') + ` +${v.length - 3}` : v.join(', ')}`);
}
const warn = r.written.filter(w => (w.warnings ?? []).length);
if (warn.length) {
  console.log('\nTEMPLATE WARNINGS:');
  for (const w of warn) console.log(`  ${w.out}: ${w.warnings.length}`);
}
