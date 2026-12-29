/** Recover the unscoped stylesheets (design tokens, resets, fonts). */
import fs from 'node:fs';
import path from 'node:path';
import { splitCssRules } from './renderer.mjs';
import { formatCss } from './css-format.mjs';

const ASSETS = 'D:/ShadowLaunch/old/out/renderer/assets';
const OUT = 'D:/ShadowLaunch/src/renderer/assets/styles';
fs.mkdirSync(OUT, { recursive: true });

const FILES = {
  'global-DIcDoNTF.css': 'global.css',
  'useFocusTrap-Bt8Kax9a.css': 'components.css',
  'UiDownloadStats-BvnJ7IAg.css': 'download-stats.css',
  'main-DcEa8yQB.css': 'main.css',
  'auth-CUFLGGSS.css': 'auth.css',
  'updater-JhTZqqV-.css': 'updater.css',
  'List-ofQFsa10.css': 'news-list.css',
  'Details-hK2wgfw7.css': 'news-details.css',
};

for (const [src, dest] of Object.entries(FILES)) {
  const css = fs.readFileSync(path.join(ASSETS, src), 'utf8');
  const globals = splitCssRules(css).filter(r => !/\[data-v-[0-9a-f]+\]/.test(r));
  if (!globals.length) continue;
  const body = globals.map(r => formatCss(r)).join('\n\n');
  fs.writeFileSync(path.join(OUT, dest), body + '\n', 'utf8');
  console.log(`${dest.padEnd(22)} ${globals.length} rules  ${(body.length / 1024).toFixed(1)} KB`);
}
