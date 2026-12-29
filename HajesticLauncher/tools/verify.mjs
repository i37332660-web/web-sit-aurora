/** Parse every emitted file to prove the reconstruction is syntactically sound. */
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';
import { collectFiles } from './rename.mjs';

const ROOT = 'D:/ShadowLaunch/src';
const files = collectFiles(ROOT, ['.ts', '.vue', '.json']);

let ok = 0;
const bad = [];
const stats = { ts: 0, vue: 0, json: 0, templates: 0, styles: 0 };

for (const f of files) {
  const rel = path.relative(ROOT, f).replaceAll('\\', '/');
  const src = fs.readFileSync(f, 'utf8');
  try {
    if (f.endsWith('.json')) { JSON.parse(src); stats.json++; ok++; continue; }
    if (f.endsWith('.vue')) {
      stats.vue++;
      const script = /<script setup>\n([\s\S]*?)\n<\/script>/.exec(src);
      if (!script) throw new Error('no <script setup> block');
      // strip the TS-only syntax acorn cannot read, then parse
      acorn.parse(stripTypes(script[1]), { ecmaVersion: 'latest', sourceType: 'module' });
      if (/<template>[\s\S]*?<\/template>/.test(src)) stats.templates++;
      if (/<style scoped>/.test(src)) stats.styles++;
      ok++; continue;
    }
    stats.ts++;
    acorn.parse(stripTypes(src), { ecmaVersion: 'latest', sourceType: 'module' });
    ok++;
  } catch (e) {
    bad.push(`${rel}: ${e.message}`);
  }
}

/** The emitted sources are JS-with-types-erased; only a few files carry annotations. */
function stripTypes(s) {
  return s
    .replace(/^import\s+type\s+.*$/gm, '')
    .replace(/:\s*Record<[^>]*>/g, '')
    .replace(/\bas\s+(?:unknown\s+as\s+)?[A-Za-z_$][\w$.<>[\]|,\s]*(?=[;,)\]}])/g, '')
    .replace(/\)\s*:\s*(?:Promise<void>|void|string|boolean|number)\s*\{/g, ') {')
    .replace(/\((\w+)\s*:\s*string\)/g, '($1)');
}

console.log(`parsed ${ok}/${files.length}  (ts ${stats.ts}, vue ${stats.vue}, json ${stats.json})`);
console.log(`vue files with a <template>: ${stats.templates}, with <style scoped>: ${stats.styles}`);
if (bad.length) { console.log('\nFAILED:'); bad.forEach(b => console.log('  ' + b)); }
