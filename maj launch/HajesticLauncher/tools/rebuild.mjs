/** One-shot, repeatable reconstruction of src/ from old/out/. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const step = (label, file, args = []) => {
  process.stdout.write(`\n=== ${label} ===\n`);
  execFileSync(process.execPath, [file, ...args], { stdio: 'inherit' });
};

fs.rmSync('D:/ShadowLaunch/src', { recursive: true, force: true });

step('module maps', 'gen-run.mjs');
step('module maps (auth)', 'gen-auth.mjs');
step('main process + preload channels', 'run-main.mjs');
step('renderer', 'run-renderer.mjs');
step('i18n locales', 'locales.mjs');
step('global stylesheets', 'global-css.mjs');
step('undo rollup renames', 'run-rename2.mjs');
step('hand-written sources', 'handwritten.mjs');
step('verify', 'verify.mjs');
