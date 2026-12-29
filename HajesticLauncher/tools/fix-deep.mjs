/**
 * One-off repair for sources emitted before `unscopeCss` knew about `:deep()`.
 *
 * Re-derives, from the shipped CSS, which scoped selectors were written with
 * `:deep()` and rewrites the matching rules in the already-generated `.vue`
 * files. A full `rebuild.mjs` produces the same result now; this exists so the
 * fix can land without discarding anything else in `src/`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { mapSelectorHeads, restoreDeepSelector, splitSelectorList } from './deep-css.mjs';

const ROOT = 'D:/ShadowLaunch';
const ASSETS = path.join(ROOT, 'old/out/renderer/assets');
const SRC = path.join(ROOT, 'src/renderer');

const norm = (s) =>
  s.replace(/\[data-v-[0-9a-f]+\]/g, '').replace(/\s*([>+~])\s*/g, ' $1 ').replace(/\s+/g, ' ').trim();

/* ---- what the bundle says was `:deep()` ----------------------------- */
const deepForm = new Map();
for (const f of fs.readdirSync(ASSETS).filter((n) => n.endsWith('.css'))) {
  const css = fs.readFileSync(path.join(ASSETS, f), 'utf8');
  mapSelectorHeads(css, (head) => {
    for (const sel of splitSelectorList(head)) {
      if (!/\[data-v-[0-9a-f]+\]/.test(sel)) continue;
      const restored = restoreDeepSelector(sel);
      if (restored.includes(':deep(')) deepForm.set(norm(sel), restored);
    }
    return head;
  });
}

/* ---- rewrite the generated components -------------------------------- */
const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.vue')) out.push(p);
  }
  return out;
};

const hit = new Set();
let files = 0, rules = 0;

for (const file of walk(SRC)) {
  const src = fs.readFileSync(file, 'utf8');
  const styleRe = /<style scoped>([\s\S]*?)<\/style>/g;
  let changedFile = false;
  const next = src.replace(styleRe, (whole, body) => {
    const patched = mapSelectorHeads(body, (head) => {
      const parts = splitSelectorList(head);
      let touched = false;
      const mapped = parts.map((sel) => {
        const replacement = deepForm.get(norm(sel));
        if (replacement === undefined || sel.includes(':deep(')) return sel;
        touched = true;
        rules++;
        hit.add(norm(sel));
        // keep the leading whitespace/newline the formatter put there
        const lead = sel.match(/^\s*/)[0];
        return lead + replacement;
      });
      if (!touched) return head;
      changedFile = true;
      const trail = head.match(/\s*$/)[0] || '  ';
      return mapped.join(',') + trail;
    });
    return `<style scoped>${patched}</style>`;
  });
  if (changedFile) {
    fs.writeFileSync(file, next);
    files++;
    console.log('  ~ ' + path.relative(ROOT, file).replace(/\\/g, '/'));
  }
}

console.log(`\n${rules} selectors rewritten in ${files} files`);
const missed = [...deepForm.keys()].filter((k) => !hit.has(k));
if (missed.length) {
  console.log(`\n${missed.length} deep selectors found no match in src (check by hand):`);
  for (const m of missed) console.log('  - ' + m);
}
