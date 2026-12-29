import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';
import { parse, declaredNames, freeIdentifiers, GLOBALS, writeFileSafe, sliceWithComments } from './lib.mjs';
import { relImport } from './split.mjs';
import { TemplateDecompiler, applyHandlerModifiers, propKey } from './vue-template.mjs';
export { formatCss, unscopeCss } from './css-format.mjs';

const ASSETS = 'D:/ShadowLaunch/old/out/renderer/assets';

/* ==================================================================== */
/* chunk loading + cross-chunk symbol table                             */
/* ==================================================================== */

export function loadChunk(file) {
  const src = fs.readFileSync(path.join(ASSETS, file), 'utf8');
  const { ast, comments } = parse(src);
  const stmts = ast.body.map((n, i) => ({ i, node: n, names: declaredNames(n) }));

  /** exported alias -> local name */
  const exportMap = new Map();
  for (const s of stmts) {
    if (s.node.type !== 'ExportNamedDeclaration' || s.node.declaration) continue;
    for (const sp of s.node.specifiers) {
      exportMap.set(sp.exported.name ?? sp.exported.value, sp.local.name);
    }
  }

  /** local name -> { chunk, name } for imports from sibling chunks, or { pkg } for npm */
  const importMap = new Map();
  for (const s of stmts) {
    if (s.node.type !== 'ImportDeclaration') continue;
    const source = s.node.source.value;
    for (const sp of s.node.specifiers) {
      if (source.startsWith('./')) {
        importMap.set(sp.local.name, { chunk: source.slice(2), alias: sp.imported?.name ?? sp.imported?.value ?? 'default' });
      } else {
        importMap.set(sp.local.name, {
          pkg: source,
          kind: sp.type === 'ImportDefaultSpecifier' ? 'default' : sp.type === 'ImportNamespaceSpecifier' ? 'namespace' : 'named',
          imported: sp.imported?.name ?? sp.imported?.value,
        });
      }
    }
  }
  return { file, src, ast, comments, stmts, exportMap, importMap };
}

/* ==================================================================== */
/* SFC reconstruction                                                    */
/* ==================================================================== */

/** Pull `__name`, `props`, `emits`, `setup` and the render fn out of a defineComponent(...) call. */
function readComponent(objNode) {
  const out = { name: null, props: null, emits: null, setup: null, inheritAttrs: null, other: [] };
  for (const p of objNode.properties) {
    if (p.type !== 'Property') continue;
    const k = propKey(p);
    if (k === '__name') out.name = p.value.value;
    else if (k === 'props') out.props = p.value;
    else if (k === 'emits') out.emits = p.value;
    else if (k === 'setup') out.setup = p.value;
    else if (k === 'inheritAttrs') out.inheritAttrs = p.value;
    else out.other.push(p);
  }
  return out;
}

function unwrapDefineComponent(init) {
  let n = init;
  if (n?.type === 'CallExpression' && n.callee.name === 'defineComponent') return n.arguments[0];
  if (n?.type === 'ObjectExpression') return n;
  return null;
}

/**
 * Rebuild a `.vue` single-file component.
 * @param group { hoisted: Map, mainDecl, exportDecl, extraStmts }
 */
export function buildSfc(chunk, group, opts) {
  const { src } = chunk;
  const objNode = unwrapDefineComponent(group.mainInit);
  if (!objNode) return null;
  const comp = readComponent(objNode);

  const hoisted = new Map();
  for (const [k, v] of group.hoisted) hoisted.set(k, v);

  const dec = new TemplateDecompiler(src, hoisted, opts.components ?? new Map());

  /* ---- script setup ------------------------------------------------ */
  const setupFn = comp.setup;
  let scriptBody = '';
  let renderFn = null;
  let usesProps = false;
  let emitLocal = null;
  let exposeLocal = null;

  // A template-only SFC compiles to `{}` plus a standalone `_sfc_render`,
  // attached through `_export_sfc(main, [["render", _sfc_render]])`.
  if (!setupFn && group.renderFn) renderFn = group.renderFn;

  if (setupFn && setupFn.body?.type === 'BlockStatement') {
    const stmts = setupFn.body.body;
    const last = stmts[stmts.length - 1];
    if (last?.type === 'ReturnStatement' && (last.argument?.type === 'ArrowFunctionExpression' || last.argument?.type === 'FunctionExpression')) {
      renderFn = last.argument;
    }
    const bodyStmts = renderFn ? stmts.slice(0, -1) : stmts;
    scriptBody = bodyStmts.map(s => sliceIndented(src, s)).join('\n');
    // second parameter destructuring: { emit, expose }
    const p2 = setupFn.params[1];
    if (p2 && p2.type === 'ObjectPattern') {
      for (const pr of p2.properties) {
        if (pr.type !== 'Property') continue;
        const key = propKey(pr);
        if (key === 'emit') emitLocal = pr.value.name;
        if (key === 'expose') exposeLocal = pr.value.name;
      }
    }
    usesProps = /\b__props\b/.test(scriptBody) || (renderFn && /\b__props\b/.test(src.slice(renderFn.start, renderFn.end)));
  }

  const head = [];
  if (comp.props) {
    const propsSrc = sliceRaw(src, comp.props);
    const tidy = dedentObject(propsSrc);
    head.push(usesProps ? `const props = defineProps(${tidy});` : `defineProps(${tidy});`);
  }
  if (comp.emits) {
    const emitsSrc = sliceRaw(src, comp.emits);
    const tidyE = dedentObject(emitsSrc);
    head.push(emitLocal ? `const emit = defineEmits(${tidyE});` : `defineEmits(${tidyE});`);
  }
  for (const p of comp.other) {
    head.push(`// component option preserved from the build: ${propKey(p)}: ${sliceRaw(src, p.value)}`);
  }

  // `const props = __props;` is the compiler's own alias for what `defineProps`
  // already returns, so it collapses to a self-assignment once renamed.
  scriptBody = scriptBody.replace(/^[ \t]*const\s+\w+\s*=\s*__props\s*;[ \t]*$\n?/gm, '');
  let script = [...head, dedent(scriptBody)].filter(Boolean).join('\n\n');
  // __props -> props ; __expose -> defineExpose ; emit alias -> emit
  // The compiler inserts `const emit = __emit;` / `const expose = __expose;`
  // aliases that `defineEmits` / `defineExpose` already provide.
  // The alias the compiler introduced (`const emit2 = __emit;`) has to be
  // dropped AND every reference to it folded onto `emit`.
  let emitAlias = null;
  if (emitLocal) {
    const re = new RegExp(`^[ \\t]*const\\s+(\\w+)\\s*=\\s*${emitLocal}\\s*;[ \\t]*$\\n?`, 'm');
    const hit = re.exec(script);
    if (hit) { emitAlias = hit[1]; script = script.replace(re, ''); }
  }
  if (exposeLocal) script = script.replace(new RegExp(`^[ \\t]*const\\s+\\w+\\s*=\\s*${exposeLocal}\\s*;[ \\t]*$\\n?`, 'gm'), '');
  if (emitAlias && emitAlias !== 'emit') script = script.replace(new RegExp(`\\b${emitAlias}\\b`, 'g'), 'emit');
  script = script.replace(/\b__props\b/g, 'props');
  if (exposeLocal) script = script.replace(new RegExp(`\\b${exposeLocal}\\(`, 'g'), 'defineExpose(');
  if (emitLocal && emitLocal !== 'emit') script = script.replace(new RegExp(`\\b${emitLocal}\\b`, 'g'), 'emit');
  script = dedent(script);

  /* ---- template ---------------------------------------------------- */
  let template = '';
  if (renderFn) {
    template = applyHandlerModifiers(dec.decompile(renderFn));
    template = template.replace(/\b__props\./g, '');
    // the template must use the same names the rewritten script declares
    if (emitLocal && emitLocal !== 'emit') template = template.replace(new RegExp(`\\b${emitLocal}\\b`, 'g'), 'emit');
    if (emitAlias && emitAlias !== 'emit') template = template.replace(new RegExp(`\\b${emitAlias}\\b`, 'g'), 'emit');
    if (exposeLocal) template = template.replace(new RegExp(`\\b${exposeLocal}\\(`, 'g'), 'defineExpose(');
  }

  return { name: comp.name, script, template, scopeId: group.scopeId, warnings: dec.warnings, inheritAttrs: comp.inheritAttrs };
}

function sliceRaw(src, node) { return src.slice(node.start, node.end); }

function sliceIndented(src, stmt) {
  const lineStart = src.lastIndexOf('\n', stmt.start - 1) + 1;
  const pad = src.slice(lineStart, stmt.start);
  return (/^\s*$/.test(pad) ? pad : '') + src.slice(stmt.start, stmt.end);
}

function dedentObject(text) {
  const lines = text.split('\n');
  if (lines.length < 2) return text;
  return lines[0] + '\n' + dedent(lines.slice(1).join('\n'));
}

function dedent(text) {
  const lines = text.split('\n');
  let min = Infinity;
  for (const l of lines) { if (!l.trim()) continue; const m = /^ */.exec(l)[0].length; if (m < min) min = m; }
  if (!isFinite(min) || min === 0) return text;
  return lines.map(l => l.slice(min)).join('\n');
}

/* ==================================================================== */
/* scoped CSS extraction                                                 */
/* ==================================================================== */

/** Split a CSS file into top-level rules/at-rules, keeping text verbatim. */
export function splitCssRules(css) {
  const rules = [];
  let depth = 0, start = 0, i = 0;
  let inStr = null, inComment = false;
  while (i < css.length) {
    const c = css[i];
    if (inComment) { if (c === '*' && css[i + 1] === '/') { inComment = false; i++; } i++; continue; }
    if (inStr) { if (c === '\\') { i += 2; continue; } if (c === inStr) inStr = null; i++; continue; }
    if (c === '/' && css[i + 1] === '*') { inComment = true; i += 2; continue; }
    if (c === '"' || c === "'") { inStr = c; i++; continue; }
    if (c === '{') { depth++; i++; continue; }
    if (c === '}') {
      depth--;
      if (depth === 0) { rules.push(css.slice(start, i + 1).trim()); start = i + 1; }
      i++; continue;
    }
    if (c === ';' && depth === 0) { rules.push(css.slice(start, i + 1).trim()); start = i + 1; i++; continue; }
    i++;
  }
  const tail = css.slice(start).trim();
  if (tail) rules.push(tail);
  return rules.filter(Boolean);
}



export { relImport, writeFileSafe, freeIdentifiers, GLOBALS, sliceWithComments, declaredNames };
