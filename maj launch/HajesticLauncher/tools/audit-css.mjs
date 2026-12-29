/**
 * Compare the CSS in the original bundle against what ended up in the
 * reconstructed sources: every rule must survive, either as a `<style scoped>`
 * block in its component or as a global stylesheet.
 */
import fs from 'node:fs';
import path from 'node:path';
import { splitCssRules } from './renderer.mjs';

const ROOT = 'D:/ShadowLaunch';
const ASSETS = path.join(ROOT, 'old/out/renderer/assets');
const CSS_FILES = fs.readdirSync(ASSETS).filter(f => f.endsWith('.css'));

/** Drop a `:deep(` marker and its matching `)` — the argument stays. */
const unwrapDeep = (s) => {
  let out = '', depth = [];
  for (const c of s) {
    if (c === '\x00') { depth.push(0); continue; }
    if (depth.length) {
      if (c === '(') depth[depth.length - 1]++;
      else if (c === ')') { if (depth[depth.length - 1] === 0) { depth.pop(); continue; } depth[depth.length - 1]--; }
    }
    out += c;
  }
  return out;
};

/** normalise so formatting differences do not count as loss */
const norm = (s) => flatten(unwrapDeep(mark(s)));

const mark = (s) => s
  .replace(/\[data-v-[0-9a-f]+\]/g, '')
  // `:deep(x)` and the scope attribute encode the same thing; both go away
  .replace(/:deep\(/g, '\x00');

const flatten = (s) => s
  .replace(/\s+/g, ' ')
  .replace(/\s*([{}:;,>+~])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();

/* ---- what the original shipped ------------------------------------- */
const original = new Map();   // normalised rule -> source file
for (const f of CSS_FILES) {
  for (const rule of splitCssRules(fs.readFileSync(path.join(ASSETS, f), 'utf8'))) {
    original.set(norm(rule), f);
  }
}

/* ---- what the reconstruction contains ------------------------------ */
const mine = new Set();
const addFrom = (css) => { for (const r of splitCssRules(css)) mine.add(norm(r)); };

const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (e.name.endsWith('.vue')) {
      const src = fs.readFileSync(p, 'utf8');
      const m = /<style scoped>\n([\s\S]*?)\n<\/style>/.exec(src);
      if (m) addFrom(m[1]);
    } else if (e.name.endsWith('.css')) {
      addFrom(fs.readFileSync(p, 'utf8'));
    }
  }
};
walk(path.join(ROOT, 'src/renderer'));

/* ---- report --------------------------------------------------------- */
const missing = [...original].filter(([rule]) => !mine.has(rule));
console.log(`original rules: ${original.size}`);
console.log(`reconstructed : ${mine.size}`);
console.log(`missing       : ${missing.length}`);

if (missing.length) {
  const byFile = {};
  for (const [rule, file] of missing) (byFile[file] ??= []).push(rule);
  for (const [file, rules] of Object.entries(byFile)) {
    console.log(`\n── ${file} (${rules.length}) ──`);
    for (const r of rules.slice(0, 12)) console.log('   ' + r.slice(0, 150));
    if (rules.length > 12) console.log(`   … ${rules.length - 12} more`);
  }
}
