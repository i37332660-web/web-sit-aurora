import * as acorn from 'acorn';
import fs from 'node:fs';
import path from 'node:path';

export function parse(src) {
  const comments = [];
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true, onComment: comments, ranges: true });
  return { ast, comments };
}

export function patNames(p, out) {
  if (!p) return out;
  switch (p.type) {
    case 'Identifier': out.push(p.name); break;
    case 'ObjectPattern': p.properties.forEach(pr => patNames(pr.type === 'RestElement' ? pr.argument : pr.value, out)); break;
    case 'ArrayPattern': p.elements.forEach(e => patNames(e, out)); break;
    case 'AssignmentPattern': patNames(p.left, out); break;
    case 'RestElement': patNames(p.argument, out); break;
    case 'Property': patNames(p.value, out); break;
  }
  return out;
}

export function declaredNames(node) {
  const out = [];
  if (node.type === 'VariableDeclaration') node.declarations.forEach(d => patNames(d.id, out));
  else if (node.type === 'FunctionDeclaration' || node.type === 'ClassDeclaration') { if (node.id) out.push(node.id.name); }
  else if (node.type === 'ImportDeclaration') node.specifiers.forEach(s => out.push(s.local.name));
  else if (node.type === 'ExportNamedDeclaration' && node.declaration) return declaredNames(node.declaration);
  return out;
}

const SKIP_KEYS = new Set(['loc', 'range', 'start', 'end', 'type']);
function children(node) {
  const out = [];
  for (const k of Object.keys(node)) {
    if (SKIP_KEYS.has(k)) continue;
    const v = node[k];
    if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === 'string') out.push(c); }
    else if (v && typeof v.type === 'string') out.push(v);
  }
  return out;
}

class Scope {
  constructor(parent) { this.parent = parent; this.vars = new Set(); }
  add(n) { this.vars.add(n); }
  has(n) { let s = this; while (s) { if (s.vars.has(n)) return true; s = s.parent; } return false; }
}

function hoistVars(body, scope) {
  const walk = (node) => {
    if (!node) return;
    switch (node.type) {
      case 'VariableDeclaration':
        if (node.kind === 'var') node.declarations.forEach(d => patNames(d.id, []).forEach(() => {}));
        if (node.kind === 'var') node.declarations.forEach(d => { const o = []; patNames(d.id, o); o.forEach(n => scope.add(n)); });
        return;
      case 'FunctionDeclaration': if (node.id) scope.add(node.id.name); return;
      case 'FunctionExpression': case 'ArrowFunctionExpression': case 'ClassDeclaration': case 'ClassExpression': return;
    }
    for (const c of children(node)) walk(c);
  };
  for (const s of body) walk(s);
}

function declareLexical(body, s) {
  hoistVars(body, s);
  for (const st of body) {
    if (st.type === 'VariableDeclaration' && st.kind !== 'var') st.declarations.forEach(d => { const o = []; patNames(d.id, o); o.forEach(x => s.add(x)); });
    else if (st.type === 'ClassDeclaration' && st.id) s.add(st.id.name);
    else if (st.type === 'FunctionDeclaration' && st.id) s.add(st.id.name);
  }
}

/** Returns the set of identifier names referenced but not bound inside `nodes`. */
export function freeIdentifiers(nodes, predeclared = []) {
  const free = new Set();

  const visitPatternDefaults = (p, scope) => {
    if (!p) return;
    if (p.type === 'AssignmentPattern') { visit(p.right, scope); visitPatternDefaults(p.left, scope); }
    else if (p.type === 'ObjectPattern') p.properties.forEach(pr => { if (pr.type === 'Property') { if (pr.computed) visit(pr.key, scope); visitPatternDefaults(pr.value, scope); } else visitPatternDefaults(pr.argument, scope); });
    else if (p.type === 'ArrayPattern') p.elements.forEach(e => visitPatternDefaults(e, scope));
    else if (p.type === 'RestElement') visitPatternDefaults(p.argument, scope);
  };

  const visit = (n, scope) => {
    if (!n) return;
    switch (n.type) {
      case 'Identifier':
        if (!scope.has(n.name)) free.add(n.name);
        return;
      case 'MemberExpression':
        visit(n.object, scope);
        if (n.computed) visit(n.property, scope);
        return;
      case 'Property':
        if (n.computed) visit(n.key, scope);
        visit(n.value, scope);
        return;
      case 'PropertyDefinition': case 'MethodDefinition':
        if (n.computed) visit(n.key, scope);
        visit(n.value, scope);
        return;
      case 'LabeledStatement': visit(n.body, scope); return;
      case 'BreakStatement': case 'ContinueStatement': return;
      case 'ImportDeclaration': return;
      case 'ExportNamedDeclaration': if (n.declaration) visit(n.declaration, scope); return;
      case 'FunctionDeclaration': case 'FunctionExpression': case 'ArrowFunctionExpression': {
        const s = new Scope(scope);
        if (n.id && n.type !== 'FunctionDeclaration') s.add(n.id.name);
        n.params.forEach(p => { const o = []; patNames(p, o); o.forEach(x => s.add(x)); });
        n.params.forEach(p => visitPatternDefaults(p, s));
        s.add('arguments');
        if (n.body.type === 'BlockStatement') { declareLexical(n.body.body, s); n.body.body.forEach(c => visit(c, s)); }
        else visit(n.body, s);
        return;
      }
      case 'ClassDeclaration': case 'ClassExpression': {
        const s = new Scope(scope);
        if (n.id) s.add(n.id.name);
        if (n.superClass) visit(n.superClass, scope);
        n.body.body.forEach(c => visit(c, s));
        return;
      }
      case 'BlockStatement': {
        const s = new Scope(scope);
        declareLexical(n.body, s);
        n.body.forEach(c => visit(c, s));
        return;
      }
      case 'SwitchStatement': {
        visit(n.discriminant, scope);
        const s = new Scope(scope);
        n.cases.forEach(c => declareLexical(c.consequent, s));
        n.cases.forEach(c => { visit(c.test, s); c.consequent.forEach(x => visit(x, s)); });
        return;
      }
      case 'ForStatement': case 'ForInStatement': case 'ForOfStatement': {
        const s = new Scope(scope);
        if (n.type === 'ForStatement') {
          if (n.init) { if (n.init.type === 'VariableDeclaration') declareLexical([n.init], s); visit(n.init, s); }
          visit(n.test, s); visit(n.update, s); visit(n.body, s);
        } else {
          if (n.left.type === 'VariableDeclaration') declareLexical([n.left], s);
          visit(n.left, s); visit(n.right, scope); visit(n.body, s);
        }
        return;
      }
      case 'CatchClause': {
        const s = new Scope(scope);
        if (n.param) { const o = []; patNames(n.param, o); o.forEach(x => s.add(x)); }
        declareLexical(n.body.body, s);
        n.body.body.forEach(c => visit(c, s));
        return;
      }
      case 'VariableDeclaration':
        n.declarations.forEach(d => { const o = []; patNames(d.id, o); o.forEach(x => scope.add(x)); visitPatternDefaults(d.id, scope); if (d.init) visit(d.init, scope); });
        return;
      case 'ObjectPattern': case 'ArrayPattern': case 'AssignmentPattern': case 'RestElement':
        visitPatternDefaults(n, scope); return;
      case 'MetaProperty': case 'ThisExpression': case 'Super': case 'Literal': case 'TemplateElement': case 'PrivateIdentifier': case 'DebuggerStatement': case 'EmptyStatement':
        return;
    }
    for (const c of children(n)) visit(c, scope);
  };

  const root = new Scope(null);
  predeclared.forEach(g => root.add(g));
  const list = Array.isArray(nodes) ? nodes : [nodes];
  const own = new Scope(root);
  declareLexical(list, own);
  list.forEach(n => visit(n, own));
  return free;
}

export const GLOBALS = new Set(['globalThis', 'undefined', 'NaN', 'Infinity', 'Object', 'Array', 'String', 'Number', 'Boolean', 'Symbol', 'BigInt', 'Math', 'JSON', 'Date', 'RegExp', 'Error', 'TypeError', 'RangeError', 'SyntaxError', 'EvalError', 'ReferenceError', 'URIError', 'AggregateError', 'Promise', 'Map', 'Set', 'WeakMap', 'WeakSet', 'Proxy', 'Reflect', 'Function', 'ArrayBuffer', 'SharedArrayBuffer', 'DataView', 'Int8Array', 'Uint8Array', 'Uint8ClampedArray', 'Int16Array', 'Uint16Array', 'Int32Array', 'Uint32Array', 'Float32Array', 'Float64Array', 'BigInt64Array', 'BigUint64Array', 'parseInt', 'parseFloat', 'isNaN', 'isFinite', 'encodeURIComponent', 'decodeURIComponent', 'encodeURI', 'decodeURI', 'console', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'setImmediate', 'clearImmediate', 'queueMicrotask', 'structuredClone', 'process', 'Buffer', 'URL', 'URLSearchParams', 'TextEncoder', 'TextDecoder', 'AbortController', 'AbortSignal', 'fetch', 'Headers', 'Request', 'Response', 'FormData', 'Blob', 'File', 'ReadableStream', 'WritableStream', 'TransformStream', 'performance', 'crypto', 'require', 'module', 'exports', '__dirname', '__filename', 'window', 'document', 'navigator', 'location', 'localStorage', 'sessionStorage', 'history', 'Event', 'CustomEvent', 'EventTarget', 'HTMLElement', 'Element', 'Node', 'Image', 'MutationObserver', 'ResizeObserver', 'IntersectionObserver', 'requestAnimationFrame', 'cancelAnimationFrame', 'getComputedStyle', 'matchMedia', 'DOMParser', 'XMLHttpRequest', 'WebSocket', 'Worker', 'atob', 'btoa', 'SVGElement', 'Intl', 'WeakRef', 'FinalizationRegistry', 'arguments', 'CSS', 'Notification', 'alert', 'HTMLCanvasElement', 'HTMLImageElement', 'HTMLInputElement', 'HTMLVideoElement', 'Audio', 'MediaError', 'ClipboardItem', 'devicePixelRatio', 'frames', 'self', 'top', 'parent', 'open', 'close', 'scrollTo', 'scrollBy', 'KeyboardEvent', 'MouseEvent', 'PointerEvent', 'TouchEvent', 'WheelEvent', 'DragEvent', 'FocusEvent', 'InputEvent', 'AnimationEvent', 'TransitionEvent', 'MessageChannel', 'MessagePort', 'BroadcastChannel', 'requestIdleCallback', 'cancelIdleCallback', 'Text', 'Comment', 'DocumentFragment', 'ShadowRoot', 'CSSStyleSheet', 'FileReader', 'OffscreenCanvas', 'createImageBitmap', 'ImageBitmap', 'DOMRect', 'DOMMatrix', 'Path2D', 'CanvasRenderingContext2D', 'Range', 'Selection', 'getSelection', 'SubmitEvent', 'ErrorEvent', 'PromiseRejectionEvent', 'StorageEvent', 'PopStateEvent', 'HashChangeEvent', 'MessageEvent', 'CloseEvent', 'ProgressEvent', 'XMLSerializer', 'NodeFilter', 'TreeWalker', 'AudioContext', 'GainNode', 'AudioBuffer', 'HTMLAudioElement', 'DOMException', 'Element', 'NodeList', 'HTMLCollection', 'CanvasGradient', 'SVGSVGElement', 'HTMLDivElement', 'HTMLSpanElement', 'HTMLButtonElement', 'HTMLTextAreaElement', 'HTMLSelectElement', 'HTMLFormElement', 'HTMLAnchorElement', 'HTMLIFrameElement', 'HTMLScriptElement', 'HTMLStyleElement', 'HTMLLinkElement', 'HTMLTemplateElement', 'HTMLSlotElement', 'CSSStyleDeclaration', 'DOMTokenList', 'NamedNodeMap', 'Attr', 'CharacterData', 'ProcessingInstruction', 'DocumentType', 'XPathResult', 'IDBDatabase', 'indexedDB']);

export function writeFileSafe(p, content) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content, 'utf8');
}

/** Slice source text for a statement together with its attached leading comments. */
export function sliceWithComments(src, comments, stmt, prevEnd) {
  let start = stmt.start;
  for (const c of comments) {
    if (c.end <= stmt.start && c.start >= prevEnd) {
      const between = src.slice(c.end, stmt.start);
      if (/^\s*$/.test(between) && (between.match(/\n/g) || []).length <= 1) { start = Math.min(start, c.start); }
    }
  }
  // walk backwards over contiguous comment block
  let changed = true;
  while (changed) {
    changed = false;
    for (const c of comments) {
      if (c.end <= start && c.start >= prevEnd) {
        const between = src.slice(c.end, start);
        if (/^\s*$/.test(between) && (between.match(/\n/g) || []).length <= 1) { start = c.start; changed = true; }
      }
    }
  }
  // include indentation on the first line
  const lineStart = src.lastIndexOf('\n', start - 1) + 1;
  if (/^\s*$/.test(src.slice(lineStart, start))) start = lineStart;
  return src.slice(start, stmt.end);
}
