import fs from 'node:fs';
import path from 'node:path';
import {
  loadChunk, buildSfc, splitCssRules, unscopeCss,
  relImport, writeFileSafe, freeIdentifiers, GLOBALS, sliceWithComments, declaredNames,
} from './renderer.mjs';
import { COMPILER_HELPERS } from './vue-template.mjs';

const ASSETS = 'D:/ShadowLaunch/old/out/renderer/assets';
const OUT = 'D:/ShadowLaunch';

/* ---------------------------------------------------------------- */
/* CSS index: scopeId -> rules, plus global rules per stylesheet      */
/* ---------------------------------------------------------------- */
export function indexCss(files) {
  const byScope = new Map();
  const globals = new Map();
  for (const f of files) {
    const css = fs.readFileSync(path.join(ASSETS, f), 'utf8');
    const rules = splitCssRules(css);
    const globalRules = [];
    for (const r of rules) {
      const ids = [...new Set([...r.matchAll(/\[(data-v-[0-9a-f]+)\]/g)].map(m => m[1]))];
      if (ids.length === 0) { globalRules.push(r); continue; }
      // a rule may mention several scopes (deep selectors); file it under each
      for (const id of ids) {
        if (!byScope.has(id)) byScope.set(id, []);
        byScope.get(id).push(r);
      }
    }
    if (globalRules.length) globals.set(f, globalRules);
  }
  return { byScope, globals };
}

/* ---------------------------------------------------------------- */
/* main emitter                                                      */
/* ---------------------------------------------------------------- */

const IGNORE_REFS = new Set(['_export_sfc', '__vitePreload', '_ctx', '_cache', '__props', '_directive_', '__vite__mapDeps']);

export function emitRenderer({ chunkMaps, cssIndex, vendor = {}, vendorByTarget = {}, dryRun = false }) {
  const chunks = new Map();
  for (const file of Object.keys(chunkMaps)) chunks.set(file, loadChunk(file));

  // --- assign statements to modules -------------------------------
  /** key `${chunkFile}::${localName}` -> module */
  const symbol = new Map();
  const allModules = [];

  for (const [file, chunk] of chunks) {
    const map = chunkMaps[file];
    const nameToStmt = new Map();
    chunk.stmts.forEach(s => s.names.forEach(n => { if (!nameToStmt.has(n)) nameToStmt.set(n, s.i); }));
    const byLine = new Map();
    chunk.stmts.forEach(s => { if (!byLine.has(s.node.loc.start.line)) byLine.set(s.node.loc.start.line, s.i); });
    const resolve = (k) => {
      if (k === '$END') return chunk.stmts.length - 1;
      if (typeof k === 'number') { if (!byLine.has(k)) throw new Error(`${file}: no statement at line ${k}`); return byLine.get(k); }
      if (!nameToStmt.has(k)) throw new Error(`${file}: name not found: ${k}`);
      return nameToStmt.get(k);
    };

    const owner = new Array(chunk.stmts.length).fill(null);
    for (const m of map) {
      const a = resolve(m.from), b = resolve(m.to);
      if (b < a) throw new Error(`${file}: inverted range ${m.out ?? m.kind} (${m.from}..${m.to})`);
      const mod = { ...m, chunk, file, stmts: [] };
      for (let i = a; i <= b; i++) {
        if (owner[i]) throw new Error(`${file}: stmt ${i} (L${chunk.stmts[i].node.loc.start.line}) claimed twice: ${owner[i].out ?? owner[i].kind} / ${m.out ?? m.kind}`);
        owner[i] = mod; mod.stmts.push(chunk.stmts[i]);
      }
      allModules.push(mod);
      if (m.kind !== 'skip') for (const s of mod.stmts) for (const n of s.names) symbol.set(`${file}::${n}`, mod);
    }
    const missed = chunk.stmts.filter((s, i) => !owner[i] && s.node.type !== 'ImportDeclaration' && s.node.type !== 'ExportNamedDeclaration');
    if (missed.length) {
      throw new Error(`${file}: ${missed.length} unassigned statements:\n` +
        missed.slice(0, 40).map(s => `  L${s.node.loc.start.line}-${s.node.loc.end.line} ${s.node.type} ${s.names.join(',')}`).join('\n'));
    }
  }

  // --- resolve a free identifier to an import source ---------------
  const resolveRef = (chunk, name) => {
    const own = symbol.get(`${chunk.file}::${name}`);
    if (own) return { module: own };
    // node_modules symbols the bundler inlined; chunk-scoped entries win so
    // that single-letter vendor locals never shadow an app symbol elsewhere
    const v = vendor[`${chunk.file}::${name}`] ?? vendor[name];
    if (v) return { pkg: v.pkg, kind: v.kind ?? 'named', imported: v.imported ?? name };
    const imp = chunk.importMap.get(name);
    if (!imp) return null;
    if (imp.pkg) return { pkg: imp.pkg, kind: imp.kind, imported: imp.imported };
    const target = chunks.get(imp.chunk);
    if (!target) return null;
    const local = target.exportMap.get(imp.alias) ?? imp.alias;
    const mod = symbol.get(`${imp.chunk}::${local}`);
    if (!mod) {
      // the sibling chunk resolved it into vendor code it had inlined
      const via = vendorByTarget[`${imp.chunk}:${local}`];
      if (via) return { pkg: via.pkg, kind: via.kind ?? 'named', imported: via.imported ?? name };
      return { unresolved: `${imp.chunk}:${local}` };
    }
    return { module: mod, name: local };
  };

  // --- emit --------------------------------------------------------
  const results = [];
  for (const mod of allModules) {
    if (mod.kind === 'skip' || mod.kind === 'alias') continue;
    const chunk = mod.chunk;
    const nodes = mod.stmts.map(s => s.node);
    const local = new Set(mod.stmts.flatMap(s => s.names));
    const free = freeIdentifiers(nodes);

    /** source -> [{local, imported, kind}] */
    const need = new Map();
    const unresolved = [];
    for (const name of free) {
      if (local.has(name) || GLOBALS.has(name)) continue;
      if (name.startsWith('_hoisted_') || IGNORE_REFS.has(name)) continue;
      if (mod.kind === 'sfc' && COMPILER_HELPERS.has(name)) continue;
      const r = resolveRef(chunk, name);
      if (!r) { unresolved.push(name); continue; }
      if (r.unresolved) { unresolved.push(`${name} (${r.unresolved})`); continue; }
      if (r.pkg) {
        push(need, r.pkg, { local: name, imported: r.imported, kind: r.kind });
        continue;
      }
      if (r.module === mod) continue;
      const targetExt = path.extname(r.module.out);
      const isSfc = targetExt === '.vue';
      const spec = relImport(mod.out, r.module.out, isSfc ? '.__keep__' : targetExt);
      // an SFC only ever has a default export
      push(need, spec, { local: name, imported: r.name ?? name, kind: isSfc ? 'default' : 'named' });
      (r.module.exports ??= new Set()).add(r.name ?? name);
    }
    mod.need = need; mod.unresolvedRefs = unresolved;
    results.push(mod);
  }

  // second pass: honour `exportAll`
  for (const mod of results) {
    if (mod.exportAll) { mod.exports ??= new Set(); mod.stmts.flatMap(s => s.names).forEach(n => mod.exports.add(n)); }
    if (mod.alsoExport) { mod.exports ??= new Set(); mod.alsoExport.forEach(n => mod.exports.add(n)); }
  }

  const written = [];
  for (const mod of results) {
    const content = mod.kind === 'sfc'
      ? renderSfcFile(mod, cssIndex)
      : renderTsFile(mod);
    if (!dryRun) writeFileSafe(path.join(OUT, mod.out), content);
    written.push({ out: mod.out, unresolved: mod.unresolvedRefs, warnings: mod.warnings });
  }
  return { written, modules: results };
}

function push(map, k, v) { if (!map.has(k)) map.set(k, []); map.get(k).push(v); }

function importBlock(need) {
  const lines = [];
  const sorted = [...need.entries()].sort((a, b) => rank(a[0]) - rank(b[0]) || a[0].localeCompare(b[0]));
  for (const [source, specs] of sorted) {
    const ns = specs.find(s => s.kind === 'namespace');
    const def = specs.find(s => s.kind === 'default');
    const named = [...new Map(specs.filter(s => s.kind !== 'namespace' && s.kind !== 'default').map(s => [s.local, s])).values()]
      .sort((a, b) => a.local.localeCompare(b.local));
    if (ns) lines.push(`import * as ${ns.local} from ${JSON.stringify(source)};`);
    const parts = [];
    if (def) parts.push(def.local);
    if (named.length) parts.push('{ ' + named.map(s => (s.imported && s.imported !== s.local) ? `${s.imported} as ${s.local}` : s.local).join(', ') + ' }');
    if (parts.length) lines.push(`import ${parts.join(', ')} from ${JSON.stringify(source)};`);
  }
  return lines.join('\n');
}
function rank(s) { return s.startsWith('.') ? 2 : 1; }

function renderTsFile(mod) {
  const { chunk } = mod;
  const exportSet = mod.exports ?? new Set();
  const parts = [];
  let prevEnd = 0;
  for (const s of mod.stmts) {
    let text = sliceWithComments(chunk.src, chunk.comments, s.node, prevEnd);
    prevEnd = s.node.end;
    if (s.names.some(n => exportSet.has(n)) && /^(const|let|var|function|async function|class)\b/.test(text.trimStart())) {
      const i = text.search(/\S/);
      const rest = text.slice(i);
      const d = skipComments(rest);
      text = text.slice(0, i) + rest.slice(0, d) + 'export ' + rest.slice(d);
    }
    parts.push(text);
  }
  const head = importBlock(mod.need);
  return ((head ? head + '\n\n' : '') + parts.join('\n\n')).replace(/\n{3,}/g, '\n\n') + '\n';
}

function skipComments(text) {
  let i = 0;
  for (;;) {
    while (i < text.length && /\s/.test(text[i])) i++;
    if (text.startsWith('/*', i)) { const e = text.indexOf('*/', i); i = e === -1 ? text.length : e + 2; continue; }
    if (text.startsWith('//', i)) { const e = text.indexOf('\n', i); i = e === -1 ? text.length : e + 1; continue; }
    break;
  }
  return i;
}

function renderSfcFile(mod, cssIndex) {
  const { chunk } = mod;
  // locate the pieces
  const hoisted = new Map();
  let mainInit = null, scopeId = null, exportName = null, renderFn = null;
  const renderFns = new Map();
  const extras = [];
  for (const s of mod.stmts) {
    const n = s.node;
    if (n.type === 'FunctionDeclaration' && n.id && /^_sfc_render/.test(n.id.name)) {
      renderFns.set(n.id.name, { type: 'ArrowFunctionExpression', params: n.params, body: n.body, start: n.start, end: n.end });
      continue;
    }
    if (n.type === 'VariableDeclaration' && n.declarations.length === 1) {
      const d = n.declarations[0];
      const id = d.id.name;
      if (id && /^_hoisted_/.test(id)) { hoisted.set(id, d.init); continue; }
      if (id && /^_sfc_main/.test(id)) { mainInit = d.init; continue; }
      if (id === '_export_sfc') continue;
      if (d.init?.type === 'CallExpression' && d.init.callee.name === '_export_sfc') {
        exportName = id;
        const arr = d.init.arguments[1];
        if (arr?.type === 'ArrayExpression') {
          for (const pair of arr.elements) {
            if (pair?.type !== 'ArrayExpression') continue;
            if (pair.elements[0]?.value === '__scopeId') scopeId = pair.elements[1].value;
            if (pair.elements[0]?.value === 'render') renderFn = renderFns.get(pair.elements[1].name) ?? null;
          }
        }
        continue;
      }
    }
    extras.push(s);
  }

  const sfc = buildSfc(chunk, { hoisted, mainInit, scopeId, renderFn }, { components: mod.components ?? new Map() });
  mod.warnings = sfc?.warnings ?? [];

  const extraSrc = extras.map(s => chunk.src.slice(s.node.start, s.node.end)).join('\n\n');
  const imports = importBlock(mod.need);

  const scriptParts = [imports, extraSrc, sfc?.script].filter(Boolean).join('\n\n');
  const out = [];
  out.push('<script setup>');
  out.push(scriptParts.replace(/\n{3,}/g, '\n\n'));
  out.push('</' + 'script>');
  out.push('');
  out.push('<template>');
  out.push(sfc?.template ?? '');
  out.push('</template>');

  if (scopeId) {
    const rules = cssIndex.byScope.get(scopeId) ?? [];
    if (rules.length) {
      out.push('');
      out.push('<style scoped>');
      out.push(rules.map(r => unscopeCss(r, scopeId)).join('\n\n'));
      out.push('</' + 'style>');
    }
  }
  return out.join('\n') + '\n';
}
