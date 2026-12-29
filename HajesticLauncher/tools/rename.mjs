/**
 * Undo rollup's deconfliction suffixes (`foo$1`, `err2`) now that each module
 * lives in its own file again. A rename is applied only when the bare name is
 * free in that file, and only when the bare name is something rollup could
 * plausibly have been deconflicting against.
 */
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';

const SKIP_KEYS = new Set(['loc', 'range', 'start', 'end', 'type']);
function walk(node, visit, parent = null, key = null) {
  if (!node || typeof node.type !== 'string') return;
  visit(node, parent, key);
  for (const k of Object.keys(node)) {
    if (SKIP_KEYS.has(k)) continue;
    const v = node[k];
    if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === 'string') walk(c, visit, node, k); }
    else if (v && typeof v.type === 'string') walk(v, visit, node, k);
  }
}

/** All identifier occurrences that are real bindings/references (not property names). */
function identifierOccurrences(ast) {
  const out = [];
  walk(ast, (n, parent, key) => {
    if (n.type !== 'Identifier') return;
    if (parent) {
      if (parent.type === 'MemberExpression' && key === 'property' && !parent.computed) return;
      if ((parent.type === 'Property' || parent.type === 'PropertyDefinition' || parent.type === 'MethodDefinition') && key === 'key' && !parent.computed) return;
      if (parent.type === 'ImportSpecifier' && key === 'imported') return;
      if (parent.type === 'ExportSpecifier') return;
      if (parent.type === 'LabeledStatement' || parent.type === 'BreakStatement' || parent.type === 'ContinueStatement') return;
      if (parent.type === 'MetaProperty') return;
    }
    out.push(n);
  });
  return out;
}

export function renameProject(files, { knownBases }) {
  const report = [];
  for (const file of files) {
    const src = fs.readFileSync(file, 'utf8');
    let ast;
    try { ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true }); }
    catch (e) { report.push(`SKIP (parse) ${file}: ${e.message}`); continue; }

    const occ = identifierOccurrences(ast);
    const present = new Set(occ.map(o => o.name));

    // candidate suffixed names in this file
    const candidates = new Map(); // suffixed -> base
    for (const name of present) {
      const m = /^([A-Za-z_$][A-Za-z0-9_$]*?)(?:\$\d+|\d+)$/.exec(name);
      if (!m) continue;
      const base = m[1];
      if (base.length < 2) continue;
      if (present.has(base)) continue;          // bare name taken in this file
      if (!knownBases.has(base)) continue;       // not a deconfliction suffix
      candidates.set(name, base);
    }
    if (!candidates.size) continue;

    // guard: two suffixed names mapping to the same base in one file
    const seen = new Map();
    for (const [s, b] of candidates) {
      if (seen.has(b)) { candidates.delete(s); candidates.delete(seen.get(b)); }
      else seen.set(b, s);
    }
    if (!candidates.size) continue;

    const edits = occ.filter(o => candidates.has(o.name)).sort((a, b) => b.start - a.start);
    let out = src;
    for (const e of edits) out = out.slice(0, e.start) + candidates.get(e.name) + out.slice(e.end);
    fs.writeFileSync(file, out, 'utf8');
    report.push(`${path.relative(process.cwd(), file)}: ${[...candidates].map(([s, b]) => `${s}->${b}`).join(', ')}`);
  }
  return report;
}

export function collectFiles(root, exts = ['.ts', '.js', '.mts', '.cts']) {
  const out = [];
  const walkDir = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (e.name !== 'node_modules') walkDir(p); }
      else if (exts.includes(path.extname(e.name))) out.push(p);
    }
  };
  walkDir(root);
  return out;
}
