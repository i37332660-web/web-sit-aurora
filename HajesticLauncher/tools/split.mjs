import fs from 'node:fs';
import path from 'node:path';
import { parse, declaredNames, freeIdentifiers, GLOBALS, writeFileSafe, sliceWithComments } from './lib.mjs';

/**
 * Generic bundle splitter.
 *  bundlePath : the rollup output to split
 *  outRoot    : project root the emitted files land under
 *  map        : [{ out, from, to }]  — `from`/`to` are top-level declared names (inclusive)
 *  opts.ext   : emitted extension (default .ts)
 */
export function splitBundle({ bundlePath, outRoot, map, ext = '.ts', extraExports = {}, dryRun = false, banner = {} }) {
  const src = fs.readFileSync(bundlePath, 'utf8');
  const { ast, comments } = parse(src);

  // --- 1. collect top-level statements -------------------------------------
  const stmts = ast.body.map((n, i) => ({ i, node: n, names: declaredNames(n) }));
  const nameToStmt = new Map();
  for (const s of stmts) for (const n of s.names) if (!nameToStmt.has(n)) nameToStmt.set(n, s.i);

  // --- 2. external (npm / node) imports ------------------------------------
  /** local name -> { source, imported | default | namespace } */
  const externals = new Map();
  for (const s of stmts) {
    if (s.node.type !== 'ImportDeclaration') continue;
    for (const sp of s.node.specifiers) {
      externals.set(sp.local.name, {
        source: s.node.source.value,
        kind: sp.type === 'ImportDefaultSpecifier' ? 'default' : sp.type === 'ImportNamespaceSpecifier' ? 'namespace' : 'named',
        imported: sp.imported?.name ?? sp.imported?.value,
      });
    }
  }

  // --- 3. assign statements to modules -------------------------------------
  const modules = [];
  const owner = new Array(stmts.length).fill(null);
  const byLine = new Map();
  stmts.forEach(s => { if (!byLine.has(s.node.loc.start.line)) byLine.set(s.node.loc.start.line, s.i); });
  const resolve = (key, which) => {
    if (key === '$END') return stmts.length - 1;
    if (typeof key === 'number') {
      if (!byLine.has(key)) throw new Error(`split: no top-level statement starts at line ${key}`);
      return byLine.get(key);
    }
    return nameToStmt.get(key);
  };
  for (const m of map) {
    const a = resolve(m.from, 'from');
    const b = resolve(m.to, 'to');
    if (a === undefined) throw new Error(`split: 'from' name not found: ${m.from} (${m.out})`);
    if (b === undefined) throw new Error(`split: 'to' name not found: ${m.to} (${m.out})`);
    if (b < a) throw new Error(`split: range inverted for ${m.out}: ${m.from}(${a}) .. ${m.to}(${b})`);
    const mod = { ...m, start: a, end: b, stmts: [] };
    for (let i = a; i <= b; i++) {
      if (owner[i] !== null) throw new Error(`split: statement ${i} claimed by both ${owner[i].out} and ${m.out}`);
      owner[i] = mod;
      mod.stmts.push(stmts[i]);
    }
    modules.push(mod);
  }

  const unassigned = stmts.filter((s, i) => owner[i] === null && s.node.type !== 'ImportDeclaration');
  if (unassigned.length) {
    const report = unassigned.map(s => `  #${s.i} L${s.node.loc.start.line}-${s.node.loc.end.line} ${s.node.type} ${s.names.join(',')}`).join('\n');
    throw new Error(`split: ${unassigned.length} unassigned top-level statements:\n${report}`);
  }

  // --- 4. name -> module ---------------------------------------------------
  const nameOwner = new Map();
  for (const m of modules) for (const s of m.stmts) for (const n of s.names) nameOwner.set(n, m);

  // --- 5. per module: free identifiers -> imports --------------------------
  const emitted = [];
  for (const m of modules) {
    const nodes = m.stmts.map(s => s.node);
    const free = freeIdentifiers(nodes);
    /** source -> Map(localName -> importedName|'*'|'default') */
    const need = new Map();
    const localNames = new Set(m.stmts.flatMap(s => s.names));

    for (const name of free) {
      if (localNames.has(name) || GLOBALS.has(name)) continue;
      const ext2 = externals.get(name);
      if (ext2) {
        if (!need.has(ext2.source)) need.set(ext2.source, []);
        need.get(ext2.source).push({ local: name, kind: ext2.kind, imported: ext2.imported });
        continue;
      }
      const dep = nameOwner.get(name);
      if (dep && dep !== m) {
        const rel = relImport(m.out, dep.out, ext);
        if (!need.has(rel)) need.set(rel, []);
        need.get(rel).push({ local: name, kind: 'named', imported: name });
        dep.exports ??= new Set();
        dep.exports.add(name);
      } else if (!dep) {
        (m.unresolved ??= new Set()).add(name);
      }
    }
    m.need = need;
    m.localNames = localNames;
  }

  // extra explicit exports (public API that nothing else in the bundle happens to use)
  for (const m of modules) {
    const extra = extraExports[m.out];
    if (extra) { m.exports ??= new Set(); extra.forEach(n => m.exports.add(n)); }
    if (m.exportAll) { m.exports ??= new Set(); m.stmts.flatMap(s => s.names).forEach(n => m.exports.add(n)); }
  }

  // --- 6. emit -------------------------------------------------------------
  for (const m of modules) {
    const importLines = [];
    const sorted = [...m.need.entries()].sort((a, b) => srcRank(a[0]) - srcRank(b[0]) || a[0].localeCompare(b[0]));
    for (const [source, specs] of sorted) {
      const ns = specs.find(s => s.kind === 'namespace');
      const def = specs.find(s => s.kind === 'default');
      const named = specs.filter(s => s.kind === 'named');
      if (ns) importLines.push(`import * as ${ns.local} from ${JSON.stringify(source)};`);
      const parts = [];
      if (def) parts.push(def.local);
      if (named.length) {
        const uniq = [...new Map(named.map(s => [s.local, s])).values()].sort((a, b) => a.local.localeCompare(b.local));
        parts.push('{ ' + uniq.map(s => (s.imported && s.imported !== s.local) ? `${s.imported} as ${s.local}` : s.local).join(', ') + ' }');
      }
      if (parts.length) importLines.push(`import ${parts.join(', ')} from ${JSON.stringify(source)};`);
    }

    const exportSet = m.exports ?? new Set();
    const bodyParts = [];
    let prevEnd = 0;
    for (const s of m.stmts) {
      let text = sliceWithComments(src, comments, s.node, prevEnd);
      prevEnd = s.node.end;
      const isExported = s.names.some(n => exportSet.has(n));
      if (isExported && /^(const|let|var|function|async function|class)\b/m.test(text.trimStart())) {
        const idx = text.search(/\S/);
        const before = text.slice(0, idx);
        const rest = text.slice(idx);
        // only prefix `export ` on the declaration line, not on a leading comment
        const declOffset = declStart(rest);
        text = before + rest.slice(0, declOffset) + 'export ' + rest.slice(declOffset);
      }
      bodyParts.push(text);
    }

    const head = [];
    if (banner[m.out]) head.push(banner[m.out]);
    if (importLines.length) head.push(importLines.join('\n'));
    const out = (head.join('\n\n') + (head.length ? '\n\n' : '') + bodyParts.join('\n\n')).replace(/\n{3,}/g, '\n\n') + '\n';

    emitted.push({ out: m.out, content: out, unresolved: m.unresolved });
    if (!dryRun) writeFileSafe(path.join(outRoot, m.out), out);
  }

  return { modules, emitted };
}

function declStart(text) {
  // skip over leading /** ... */ or // comments to the actual declaration keyword
  let i = 0;
  for (;;) {
    while (i < text.length && /\s/.test(text[i])) i++;
    if (text.startsWith('/*', i)) { const e = text.indexOf('*/', i); i = e === -1 ? text.length : e + 2; continue; }
    if (text.startsWith('//', i)) { const e = text.indexOf('\n', i); i = e === -1 ? text.length : e + 1; continue; }
    break;
  }
  return i;
}

function srcRank(s) {
  if (s.startsWith('node:')) return 0;
  if (s.startsWith('.')) return 2;
  return 1;
}

export function relImport(fromFile, toFile, ext) {
  let rel = path.relative(path.dirname(fromFile), toFile).replaceAll('\\', '/');
  if (!rel.startsWith('.')) rel = './' + rel;
  // `.vue` specifiers must keep their extension; `.ts` ones must lose it
  if (ext === '.__keep__') return rel;
  return rel.replace(new RegExp(`\\${ext}$`), '');
}
