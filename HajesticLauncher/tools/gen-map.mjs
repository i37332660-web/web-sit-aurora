/**
 * Derive a module map for a renderer chunk automatically.
 *
 * Each `.vue` file shows up in the bundle as a run of `_hoisted_*` constants,
 * one `_sfc_main*` component object and a final `const Name = _export_sfc(...)`.
 * Anything between two such runs is ordinary module code.
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadChunk } from './renderer.mjs';
import { freeIdentifiers } from './lib.mjs';

export function generateMap(chunkFile, { skips = [], names = {}, tsDir = 'src/renderer/lib' }) {
  const chunk = loadChunk(chunkFile);
  const stmts = chunk.stmts;

  const byLine = new Map();
  stmts.forEach(s => { if (!byLine.has(s.node.loc.start.line)) byLine.set(s.node.loc.start.line, s.i); });
  const idxOf = (k) => {
    if (typeof k === 'number') { if (!byLine.has(k)) throw new Error(`${chunkFile}: no statement at line ${k}`); return byLine.get(k); }
    const s = stmts.find(x => x.names.includes(k));
    if (!s) throw new Error(`${chunkFile}: name not found ${k}`);
    return s.i;
  };

  // mark skip ranges
  const skipped = new Array(stmts.length).fill(false);
  const skipRanges = skips.map(([a, b]) => [idxOf(a), idxOf(b)]);
  for (const [a, b] of skipRanges) for (let i = a; i <= b; i++) skipped[i] = true;

  // reference counts across the whole chunk, per statement
  const refs = stmts.map(s => (s.node.type === 'ImportDeclaration' || s.node.type === 'ExportNamedDeclaration')
    ? new Set() : freeIdentifiers([s.node]));

  const isHoisted = (s) => s.names.some(n => /^_hoisted_/.test(n));
  const isSfcMain = (s) => s.names.some(n => /^_sfc_main/.test(n) || n === '_sfc_render');
  const closesSfc = (s) => {
    if (s.node.type !== 'VariableDeclaration' || s.node.declarations.length !== 1) return null;
    const d = s.node.declarations[0];
    if (!d.init) return null;
    if (d.init.type === 'CallExpression' && d.init.callee.name === '_export_sfc') return d.id.name;
    if (d.init.type === 'Identifier' && /^_sfc_main/.test(d.init.name)) return d.id.name;
    return null;
  };

  // 1. find SFC cores: the contiguous run of _hoisted_/_sfc_main ending at the export
  const groups = [];
  for (let i = 0; i < stmts.length; i++) {
    if (skipped[i]) continue;
    const comp = closesSfc(stmts[i]);
    if (!comp) continue;
    let start = i;
    while (start - 1 >= 0 && !skipped[start - 1] && (isHoisted(stmts[start - 1]) || isSfcMain(stmts[start - 1]))) start--;
    groups.push({ kind: 'sfc', comp, start, end: i });
  }

  // A component with no scoped style gets no `_export_sfc` wrapper: the
  // `_sfc_main*` const is the component itself.
  for (let i = 0; i < stmts.length; i++) {
    if (skipped[i] || !isSfcMain(stmts[i])) continue;
    if (groups.some(g => i >= g.start && i <= g.end)) continue;
    let start = i;
    while (start - 1 >= 0 && !skipped[start - 1] && isHoisted(stmts[start - 1])
      && !groups.some(g => start - 1 >= g.start && start - 1 <= g.end)) start--;
    const init = stmts[i].node.declarations?.[0]?.init;
    const obj = init?.type === 'CallExpression' ? init.arguments[0] : init;
    const nameProp = obj?.properties?.find(pr => (pr.key?.name ?? pr.key?.value) === '__name');
    groups.push({ kind: 'sfc', comp: nameProp?.value?.value ?? stmts[i].names[0], start, end: i });
  }
  groups.sort((a, b) => a.start - b.start);

  // 2. absorb the private constants that sit right above a component
  for (const g of groups) {
    for (;;) {
      const p = g.start - 1;
      if (p < 0 || skipped[p]) break;
      const prev = stmts[p];
      if (groups.some(x => x !== g && p >= x.start && p <= x.end)) break;
      if (prev.node.type === 'ImportDeclaration' || prev.node.type === 'ExportNamedDeclaration') break;
      const span = prev.node.loc.end.line - prev.node.loc.start.line;
      if (span > 12) break;                       // a real module, not a constant
      if (prev.names.length === 0) break;
      // used anywhere outside this group? then it belongs in its own module
      const usedOutside = stmts.some((s, j) =>
        (j < g.start || j > g.end) && j !== p && prev.names.some(n => refs[j].has(n)));
      if (usedOutside) break;
      g.start = p;
    }
  }

  // 3. everything left over becomes plain modules, split at each gap
  const claimed = new Array(stmts.length).fill(false);
  for (const g of groups) for (let i = g.start; i <= g.end; i++) claimed[i] = true;
  for (let i = 0; i < stmts.length; i++) if (skipped[i]) claimed[i] = true;

  const plain = [];
  let run = null;
  for (let i = 0; i < stmts.length; i++) {
    const s = stmts[i];
    if (claimed[i] || s.node.type === 'ImportDeclaration' || s.node.type === 'ExportNamedDeclaration') {
      if (run) { plain.push(run); run = null; }
      continue;
    }
    if (!run) run = { kind: 'ts', start: i, end: i };
    else run.end = i;
  }
  if (run) plain.push(run);

  // 4. stitch the ordered map
  const all = [...groups, ...plain, ...skipRanges.map(([a, b]) => ({ kind: 'skip', start: a, end: b }))]
    .sort((a, b) => a.start - b.start);

  return all.map(g => {
    const first = stmts[g.start], last = stmts[g.end];
    const from = first.names[0] ?? first.node.loc.start.line;
    const to = last.names[0] ?? last.node.loc.start.line;
    if (g.kind === 'skip') return { kind: 'skip', from, to };
    if (g.kind === 'sfc') {
      const out = names[g.comp] ?? `src/renderer/components/${g.comp}.vue`;
      return { out, kind: 'sfc', from, to, comp: g.comp };
    }
    const key = last.names[0] ?? `mod${g.start}`;
    const out = names[key] ?? `${tsDir}/${key}.ts`;
    return { out, from, to, exportAll: true, key };
  });
}

export function printMap(map, varName) {
  const lines = map.map(m => {
    const f = typeof m.from === 'number' ? m.from : JSON.stringify(m.from);
    const t = typeof m.to === 'number' ? m.to : JSON.stringify(m.to);
    if (m.kind === 'skip') return `  { kind: 'skip', from: ${f}, to: ${t} },`;
    if (m.kind === 'sfc') return `  { out: ${JSON.stringify(m.out)}, kind: 'sfc', from: ${f}, to: ${t} },`;
    if (m.kind === 'alias') return `  { out: ${JSON.stringify(m.out)}, kind: 'alias', from: ${f}, to: ${t} },`;
    return `  { out: ${JSON.stringify(m.out)}, from: ${f}, to: ${t}, exportAll: true },`;
  });
  return `export const ${varName} = [\n${lines.join('\n')}\n];\n`;
}
