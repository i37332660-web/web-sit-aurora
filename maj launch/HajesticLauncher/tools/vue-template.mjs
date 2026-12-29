/**
 * Decompile a Vue 3 compiled render function back into template syntax.
 *
 * The production build keeps every runtime helper call intact (`createVNode`,
 * `renderList`, `withCtx`, …), so the original template is recoverable almost
 * one-for-one — the only things genuinely lost are whitespace and the author's
 * choice between equivalent spellings (`v-bind:x` vs `:x`).
 */

const SELF_CLOSING = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

export class TemplateDecompiler {
  /**
   * @param src        full source text of the chunk (for slicing expressions)
   * @param hoisted    Map of `_hoisted_N` -> AST node of its initialiser
   * @param components Map of local identifier -> tag name to print
   */
  constructor(src, hoisted = new Map(), components = new Map()) {
    this.src = src;
    this.hoisted = hoisted;
    this.components = components;
    this.warnings = [];
    this.usedComponents = new Set();
  }

  /* ------------------------------------------------------------------ */
  /* expression printing                                                 */
  /* ------------------------------------------------------------------ */

  raw(node) { return this.src.slice(node.start, node.end); }

  /** Rewrite a compiled expression back to what the template author wrote. */
  expr(node) {
    if (!node) return '';
    const edits = [];
    const walk = (n, parent) => {
      if (!n || typeof n.type !== 'string') return;
      // toDisplayString(x) -> x : the compiler wraps interpolations, the
      // template author just wrote the expression
      if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.callee.name === 'toDisplayString' && n.arguments.length === 1) {
        edits.push({ start: n.start, end: n.end, text: this.expr(n.arguments[0]) });
        return;
      }
      // unref(x) -> x
      if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.callee.name === 'unref' && n.arguments.length === 1) {
        edits.push({ start: n.start, end: n.end, text: this.expr(n.arguments[0]) });
        return;
      }
      // _ctx.foo / $props.foo / __props.foo / $setup.foo -> foo
      if (n.type === 'MemberExpression' && !n.computed && n.object.type === 'Identifier'
        && ['_ctx', '$props', '__props', '$setup', '$data'].includes(n.object.name)) {
        const prop = n.property.name;
        // _ctx.$slots / _ctx.$attrs keep their `$`
        edits.push({ start: n.start, end: n.end, text: prop });
        return;
      }
      // ref.value -> ref  (only for identifiers, never for `foo.bar.value` chains we can't judge)
      if (n.type === 'MemberExpression' && !n.computed && n.property.name === 'value' && n.object.type === 'Identifier') {
        edits.push({ start: n.start, end: n.end, text: this.expr(n.object) });
        return;
      }
      for (const k of Object.keys(n)) {
        if (k === 'start' || k === 'end' || k === 'loc' || k === 'range' || k === 'type') continue;
        const v = n[k];
        if (Array.isArray(v)) v.forEach(c => c && typeof c.type === 'string' && walk(c, n));
        else if (v && typeof v.type === 'string') walk(v, n);
      }
    };
    walk(node, null);
    let out = this.raw(node);
    const base = node.start;
    for (const e of edits.sort((a, b) => b.start - a.start)) {
      out = out.slice(0, e.start - base) + e.text + out.slice(e.end - base);
    }
    return out.replace(/\s+/g, ' ').trim();
  }

  /* ------------------------------------------------------------------ */
  /* entry point                                                         */
  /* ------------------------------------------------------------------ */

  /** `render` is the arrow function `(_ctx, _cache) => ...` */
  decompile(renderFn) {
    let body = renderFn.body;
    if (body.type === 'BlockStatement') {
      const ret = body.body.find(s => s.type === 'ReturnStatement');
      if (!ret) return '';
      body = ret.argument;
    }
    const out = this.node(body, 1);
    return out;
  }

  /* ------------------------------------------------------------------ */
  /* nodes                                                               */
  /* ------------------------------------------------------------------ */

  indent(d) { return '  '.repeat(d); }

  /** Render one vnode-producing expression into template text. */
  node(n, depth) {
    if (!n) return '';
    switch (n.type) {
      case 'SequenceExpression': // openBlock(), createElementBlock(...)
        return this.node(n.expressions[n.expressions.length - 1], depth);
      case 'ParenthesizedExpression':
        return this.node(n.expression, depth);
      case 'ConditionalExpression':
        return this.conditional(n, depth);
      case 'SpreadElement':
        return this.node(n.argument, depth);
      case 'ObjectExpression':
        return this.slots(n, depth);
      case 'LogicalExpression':
        // `_cache[n] || (_cache[n] = <static children>)` — hoisted static content
        if (n.operator === '||' && n.right?.type === 'AssignmentExpression') {
          return this.node(n.right.right, depth);
        }
        if (n.operator === '&&') {
          const inner = this.node(n.right, depth);
          return this.withDirective(inner, `v-if="${escapeAttr(this.expr(n.left))}"`);
        }
        return this.text(n, depth);
      case 'ArrayExpression':
        return n.elements.map(e => this.node(e, depth)).filter(Boolean).join('\n');
      case 'CallExpression':
        return this.call(n, depth);
      case 'Literal':
        return typeof n.value === 'string' ? this.indent(depth) + escapeText(n.value) : '';
      case 'TemplateLiteral':
      case 'Identifier':
      case 'MemberExpression':
      case 'BinaryExpression':
        return this.indent(depth) + `{{ ${this.expr(n)} }}`;
      default:
        this.warnings.push(`unhandled node ${n.type}: ${this.raw(n).slice(0, 120)}`);
        return this.indent(depth) + `<!-- ??? ${this.raw(n).slice(0, 200)} -->`;
    }
  }

  text(n, depth) { return this.indent(depth) + `{{ ${this.expr(n)} }}`; }

  /** cond ? A : B  → v-if / v-else (B may be a comment placeholder). */
  conditional(n, depth) {
    const isEmpty = (x) => x && x.type === 'CallExpression' && x.callee.name === 'createCommentVNode';
    const cond = this.expr(n.test);
    const a = this.node(n.consequent, depth);
    if (isEmpty(n.alternate)) return this.withDirective(a, `v-if="${escapeAttr(cond)}"`);
    // chained else-if
    if (n.alternate.type === 'ConditionalExpression') {
      const head = this.withDirective(a, `v-if="${escapeAttr(cond)}"`);
      const rest = this.conditionalChain(n.alternate, depth);
      return head + '\n' + this.indent(depth) + rest;
    }
    const b = this.node(n.alternate, depth);
    return this.withDirective(a, `v-if="${escapeAttr(cond)}"`) + '\n' + this.indent(depth) + this.asElse(b).trimStart();
  }

  conditionalChain(n, depth) {
    const isEmpty = (x) => x && x.type === 'CallExpression' && x.callee.name === 'createCommentVNode';
    const cond = this.expr(n.test);
    const a = this.node(n.consequent, depth);
    const head = this.withDirective(a, `v-else-if="${escapeAttr(cond)}"`).trimStart();
    if (isEmpty(n.alternate)) return head;
    if (n.alternate.type === 'ConditionalExpression') {
      return head + '\n' + this.indent(depth) + this.conditionalChain(n.alternate, depth);
    }
    const b = this.node(n.alternate, depth);
    return head + '\n' + this.indent(depth) + this.asElse(b).trimStart();
  }

  /**
   * Attach the `v-else` half of a conditional. When the alternate already
   * rendered its own `v-if` (a nested `cond && node`), that has to become
   * `v-else-if` — the two directives cannot sit on one element.
   */
  asElse(markup) {
    if (countRoots(markup) === 1 && /^\s*<[A-Za-z][-\w.]*[^>]*\sv-if=/.test(markup)) {
      return markup.replace(/\sv-if=/, ' v-else-if=');
    }
    return this.withDirective(markup, 'v-else');
  }

  /**
   * Splice an extra attribute into the opening tag of already-rendered markup.
   * A branch that rendered several sibling roots (a compiled Fragment) has to
   * be wrapped in `<template>` instead, or the following `v-else` would no
   * longer be adjacent to its `v-if`.
   */
  withDirective(markup, directive) {
    const m = /^(\s*)<([A-Za-z][-\w.]*)/.exec(markup);
    if (!m || countRoots(markup) > 1) {
      const pad = /^\s*/.exec(markup)[0].replace(/^\n+/, '');
      return `${pad}<template ${directive}>${markup.trim() ? '\n' + markup + '\n' + pad : ''}</template>`;
    }
    const at = m[0].length;
    return markup.slice(0, at) + ' ' + directive + markup.slice(at);
  }

  call(n, depth) {
    const callee = n.callee.type === 'Identifier' ? n.callee.name : null;
    const a = n.arguments;
    switch (callee) {
      case 'createElementBlock':
      case 'createBlock':
      case 'createElementVNode':
      case 'createBaseVNode':
      case 'createVNode':
        return this.element(a[0], a[1], a[2], depth, n);
      case 'createTextVNode':
        return a[0] ? this.node(a[0], depth) : '';
      case 'toDisplayString':
        return this.indent(depth) + `{{ ${this.expr(a[0])} }}`;
      case 'createCommentVNode':
        return a[0] && a[0].value ? `<!-- ${a[0].value} -->` : '';
      case 'renderSlot':
        return this.slot(a, depth);
      case 'withDirectives':
        return this.directives(a, depth);
      case 'renderList':
        return this.forLoop(a, depth, null);
      case 'openBlock':
        return '';
      case 'normalizeClass':
      case 'normalizeStyle':
      case 'normalizeProps':
      case 'guardReactiveProps':
      case 'toHandlers':
        return this.node(a[0], depth);
      case 'resolveDynamicComponent':
        return `<component :is="${this.expr(a[0])}" />`;
      case 'createSlots': {
        const base = a[0] ? this.slots(a[0], depth) : '';
        const dyn = a[1] && a[1].type === 'ArrayExpression'
          ? a[1].elements.map(e => this.dynamicSlot(e, depth)).filter(Boolean).join('\n') : '';
        return [base, dyn].filter(Boolean).join('\n');
      }
      default:
        // an inline helper the author wrote in the template, e.g. `fmt(x)`
        return this.indent(depth) + `{{ ${this.expr(n)} }}`;
    }
  }

  /** `createSlots` extra entries: `{ name: "x", fn: withCtx(...) }`, often behind a v-if. */
  dynamicSlot(node, depth) {
    if (!node) return '';
    if (node.type === 'ConditionalExpression') {
      const inner = this.dynamicSlot(node.consequent, depth);
      return inner ? this.withDirective(inner, `v-if="${escapeAttr(this.expr(node.test))}"`) : '';
    }
    if (node.type !== 'ObjectExpression') return '';
    const nameProp = node.properties.find(p => propKey(p) === 'name');
    const fnProp = node.properties.find(p => propKey(p) === 'fn');
    if (!nameProp || !fnProp) return '';
    const name = nameProp.value.type === 'Literal' ? nameProp.value.value : null;
    const wrapped = fnProp.value.type === 'CallExpression' ? fnProp.value.arguments[0] : fnProp.value;
    if (!wrapped || wrapped.type !== 'ArrowFunctionExpression') return '';
    const slotProps = (wrapped.params || []).map(x => this.raw(x)).join(', ');
    let body = wrapped.body;
    if (body.type === 'BlockStatement') {
      const ret = body.body.find(st => st.type === 'ReturnStatement');
      body = ret ? ret.argument : null;
    }
    const header = name !== null ? `#${name}` : `#[${escapeAttr(this.expr(nameProp.value))}]`;
    const bind = slotProps ? `="${slotProps}"` : '';
    return `${this.indent(depth)}<template ${header}${bind}>
${this.childrenOf(body, depth + 1)}
${this.indent(depth)}</template>`;
  }

  /** `renderSlot(_ctx.$slots, "name", props, fallback)` */
  slot(args, depth) {
    const name = args[1] && args[1].type === 'Literal' ? args[1].value
      : args[1] ? `:name="${this.expr(args[1])}"` : 'default';
    const attrs = [];
    if (args[1] && args[1].type !== 'Literal') attrs.push(`:name="${escapeAttr(this.expr(args[1]))}"`);
    else if (name !== 'default') attrs.push(`name="${name}"`);
    if (args[2] && args[2].type === 'ObjectExpression') {
      for (const p of args[2].properties) {
        if (p.type !== 'Property') continue;
        attrs.push(`:${propKey(p)}="${escapeAttr(this.expr(p.value))}"`);
      }
    }
    const fallback = args[3];
    const head = `<slot${attrs.length ? ' ' + attrs.join(' ') : ''}`;
    if (!fallback || fallback.type !== 'ArrowFunctionExpression') return `${this.indent(depth)}${head} />`;
    const inner = this.childrenOf(fallback.body, depth + 1);
    if (!inner.trim()) return `${this.indent(depth)}${head} />`;
    return `${this.indent(depth)}${head}>\n${inner}\n${this.indent(depth)}</slot>`;
  }

  /** `withDirectives(vnode, [[vModelText, expr, arg, modifiers], …])` */
  directives(args, depth) {
    let markup = this.node(args[0], depth);
    const list = args[1];
    if (list && list.type === 'ArrayExpression') {
      for (const d of list.elements) {
        if (!d || d.type !== 'ArrayExpression') continue;
        const [dir, value, arg, mods] = d.elements;
        const dirName = dir && dir.type === 'Identifier' ? dir.name : '';
        const modStr = mods && mods.type === 'ObjectExpression'
          ? mods.properties.map(p => '.' + propKey(p)).join('') : '';
        let attr;
        if (/^vModel/.test(dirName)) attr = `v-model${arg ? ':' + this.expr(arg) : ''}${modStr}="${escapeAttr(this.expr(value))}"`;
        else if (dirName === 'vShow') attr = `v-show="${escapeAttr(this.expr(value))}"`;
        else if (dirName === 'vHtml') attr = `v-html="${escapeAttr(this.expr(value))}"`;
        else if (dirName === 'vText') attr = `v-text="${escapeAttr(this.expr(value))}"`;
        else {
          const custom = dirName.replace(/^_?directive_/, '').replace(/^v(?=[A-Z])/, '');
          attr = `v-${kebab(custom)}${arg ? ':' + this.expr(arg) : ''}${modStr}="${escapeAttr(this.expr(value))}"`;
        }
        // `v-model` compiles to BOTH an `onUpdate:modelValue` prop and a
        // `vModelText` directive; the props pass already emitted one.
        const attrName = attr.slice(0, attr.indexOf('='));
        if (new RegExp(`\\s${escapeRe(attrName)}=`).test(markup)) continue;
        markup = this.withDirective(markup, attr);
      }
    }
    return markup;
  }

  /** `renderList(list, (item, i) => vnode)` — emits the child with `v-for`. */
  forLoop(args, depth, keyHint) {
    const [list, fn] = args;
    const params = (fn.params || []).map(p => this.raw(p));
    const alias = params.length > 1 ? `(${params.join(', ')})` : (params[0] ?? '_');
    let bodyNode = fn.body;
    if (bodyNode.type === 'BlockStatement') {
      const ret = bodyNode.body.find(s => s.type === 'ReturnStatement');
      bodyNode = ret ? ret.argument : null;
    }
    const markup = this.node(bodyNode, depth);
    return this.withDirective(markup, `v-for="${escapeAttr(alias)} in ${escapeAttr(this.expr(list))}"`);
  }

  /* ------------------------------------------------------------------ */
  /* elements                                                            */
  /* ------------------------------------------------------------------ */

  element(tagNode, propsNode, childrenNode, depth, callNode) {
    // Fragment / Teleport / Transition / KeepAlive …
    let tag;
    let isComponent = false;
    let isExpr = null;
    // `<RouterView>` in `<script setup>` compiles to `unref(RouterView)`
    while (tagNode && tagNode.type === 'CallExpression' && tagNode.callee.type === 'Identifier'
      && ['unref', 'markRaw', 'toRaw'].includes(tagNode.callee.name)) {
      tagNode = tagNode.arguments[0];
    }
    if (!tagNode) tag = 'template';
    else if (tagNode.type === 'Literal') tag = tagNode.value;
    else if (tagNode.type === 'Identifier') {
      const n = tagNode.name;
      if (n === 'Fragment') tag = null;
      else {
        // `resolveComponent("RouterView")` is bound to `_component_RouterView`
        const bare = n.replace(/^_component_/, '');
        tag = this.components.get(n) ?? bare;
        isComponent = true;
        if (bare === n) this.usedComponents.add(n);
      }
    } else if (tagNode.type === 'CallExpression' && tagNode.callee.name === 'resolveComponent') {
      tag = tagNode.arguments[0].value; isComponent = true;
    } else if (tagNode.type === 'CallExpression' && tagNode.callee.name === 'resolveDynamicComponent') {
      tag = 'component'; isComponent = true;
      isExpr = this.expr(tagNode.arguments[0]);
    } else {
      tag = 'component'; isComponent = true;
      isExpr = this.expr(tagNode);
    }

    const attrs = this.props(propsNode, callNode);
    if (isExpr !== null) attrs.unshift(`:is="${escapeAttr(isExpr)}"`);
    // A compiled Fragment has no tag of its own: its children are siblings of
    // whatever surrounds it, so they stay at the current depth.
    if (tag === null) return this.childrenOf(childrenNode, depth);

    const children = this.childrenOf(childrenNode, depth + 1);

    const pad = this.indent(depth);
    const attrStr = attrs.length ? ' ' + attrs.join(' ') : '';
    if (!children.trim()) {
      if (SELF_CLOSING.has(tag)) return `${pad}<${tag}${attrStr} />`;
      return `${pad}<${tag}${attrStr} />`;
    }
    const oneLine = !children.includes('\n') && children.length + attrStr.length + tag.length < 80;
    if (oneLine) return `${pad}<${tag}${attrStr}>${children.trim()}</${tag}>`;
    return `${pad}<${tag}${attrStr}>\n${children}\n${pad}</${tag}>`;
  }

  /** children may be: array of vnodes, a slots object, a string, or an expression */
  childrenOf(node, depth) {
    if (!node) return '';
    switch (node.type) {
      case 'ArrayExpression':
        return node.elements.map(e => this.node(e, depth)).filter(s => s !== '').join('\n');
      case 'ObjectExpression':
        return this.slots(node, depth);
      case 'Literal':
        return typeof node.value === 'string' ? this.indent(depth) + escapeText(node.value) : '';/*keep*/
      case 'CallExpression':
        if (node.callee.name === 'toDisplayString') return this.indent(depth) + `{{ ${this.expr(node.arguments[0])} }}`;
        return this.node(node, depth);
      case 'ConditionalExpression':
      case 'SequenceExpression':
      case 'LogicalExpression':
        return this.node(node, depth);
      case 'Identifier':
        if (node.name === 'null' ) return '';
        return this.indent(depth) + `{{ ${this.expr(node)} }}`;
      case 'MemberExpression':
      case 'TemplateLiteral':
      case 'BinaryExpression':
        return this.indent(depth) + `{{ ${this.expr(node)} }}`;
      default:
        return '';
    }
  }

  /** `{ default: withCtx(() => [...]), header: withCtx(...), _: 1 }` */
  slots(node, depth) {
    const parts = [];
    for (const p of node.properties) {
      if (p.type !== 'Property') continue;
      const name = propKey(p);
      if (name === '_') continue;
      const fn = p.value;
      if (!fn || (fn.type !== 'CallExpression' && fn.type !== 'ArrowFunctionExpression')) continue;
      const arrow = fn.type === 'CallExpression' ? fn.arguments[0] : fn;
      if (!arrow || arrow.type !== 'ArrowFunctionExpression') continue;
      const slotProps = (arrow.params || []).map(x => this.raw(x)).join(', ');
      let body = arrow.body;
      if (body.type === 'BlockStatement') {
        const ret = body.body.find(s => s.type === 'ReturnStatement');
        body = ret ? ret.argument : null;
      }
      if (name === 'default' && !slotProps) {
        parts.push(this.childrenOf(body, depth));
      } else {
        const inner = this.childrenOf(body, depth + 1);
        const bind = slotProps ? `="${slotProps}"` : '';
        parts.push(`${this.indent(depth)}<template #${name}${bind}>\n${inner}\n${this.indent(depth)}</template>`);
      }
    }
    return parts.filter(s => s !== '').join('\n');
  }

  /* ------------------------------------------------------------------ */
  /* props                                                               */
  /* ------------------------------------------------------------------ */

  props(node, callNode) {
    if (!node) return [];
    if (node.type === 'Identifier' && this.hoisted.has(node.name)) {
      return this.props(this.hoisted.get(node.name), callNode);
    }
    if (node.type === 'Literal' && node.value === null) return [];
    if (node.type === 'CallExpression') {
      const c = node.callee.name;
      if (c === 'mergeProps') return node.arguments.flatMap(x => this.props(x, callNode));
      if (c === 'normalizeProps' || c === 'guardReactiveProps') return this.props(node.arguments[0], callNode);
      if (c === 'toHandlers') return [`v-on="${escapeAttr(this.expr(node.arguments[0]))}"`];
      return [`v-bind="${escapeAttr(this.expr(node))}"`];
    }
    if (node.type !== 'ObjectExpression') return [`v-bind="${escapeAttr(this.expr(node))}"`];

    const out = [];
    // `ref="el"` inside `<script setup>` compiles to `ref_key: "el", ref: el`
    const hasRefKey = node.properties.some(p => p.type === 'Property' && propKey(p) === 'ref_key');
    for (const p of node.properties) {
      if (p.type === 'SpreadElement') { out.push(`v-bind="${escapeAttr(this.expr(p.argument))}"`); continue; }
      const key = propKey(p);
      if (key === 'ref_key') { out.push(`ref="${p.value.value}"`); continue; }
      if (key === 'ref' && hasRefKey) continue;
      const v = p.value;

      // `v-model` plus an explicit `@update:x` handler compile to an ARRAY of
      // handlers; split it back into the two directives the author wrote.
      if (key.startsWith('onUpdate:') && v.type === 'ArrayExpression') {
        let model = null;
        const rest = [];
        for (const el of v.elements) {
          const hit = model === null ? matchVModel(key, el, this) : null;
          if (hit) model = hit;
          else rest.push(el);
        }
        if (model) out.push(model);
        for (const el of rest) out.push(`@update:${kebab(key.slice(9))}="${this.handler(el)}"`);
        if (model || rest.length) continue;
      }

      // v-model:  "onUpdate:modelValue": _cache[n] || (_cache[n] = ($e) => x.value = $e)
      const vm = matchVModel(key, v, this);
      if (vm) { out.push(vm); continue; }

      if (key.startsWith('onUpdate:')) {
        out.push(`@update:${kebab(key.slice(9))}="${this.handler(v)}"`);
        continue;
      }
      if (/^on[A-Z]/.test(key)) {
        const { name, mods } = eventName(key);
        out.push(`@${name}${mods}="${this.handler(v)}"`);
        continue;
      }
      // `v-html` / `v-text` compile to the `innerHTML` / `textContent` props;
      // written back as plain attributes they would not render at all.
      if (key === 'innerHTML') { out.push(`v-html="${escapeAttr(this.expr(v))}"`); continue; }
      if (key === 'textContent') { out.push(`v-text="${escapeAttr(this.expr(v))}"`); continue; }
      if (key === 'key') { out.push(`:key="${escapeAttr(this.expr(v))}"`); continue; }
      if (key === 'ref') {
        if (v.type === 'Literal') out.push(`ref="${v.value}"`);
        else out.push(`:ref="${escapeAttr(this.expr(v))}"`);
        continue;
      }
      if (v.type === 'Literal') {
        if (v.value === true) { out.push(kebab(key)); continue; }
        if (typeof v.value === 'string') { out.push(`${kebab(key)}="${escapeAttr(v.value)}"`); continue; }
        out.push(`:${kebab(key)}="${escapeAttr(v.raw ?? String(v.value))}"`);
        continue;
      }
      if (v.type === 'CallExpression' && (v.callee.name === 'normalizeClass' || v.callee.name === 'normalizeStyle')) {
        out.push(`:${kebab(key)}="${escapeAttr(this.expr(v.arguments[0]))}"`);
        continue;
      }
      out.push(`:${kebab(key)}="${escapeAttr(this.expr(v))}"`);
    }

    // `v-model="x"` already supplies the `modelValue` prop; the compiler emits
    // both, but writing both back would bind the prop twice.
    const models = out
      .map(a => /^v-model(?::([\w-]+))?="(.*)"$/.exec(a))
      .filter(Boolean)
      .map(m => ({ prop: m[1] ?? 'model-value', expr: m[2] }));
    if (models.length) {
      return out.filter(attr => !models.some(m => attr === `:${m.prop}="${m.expr}"`));
    }
    return out;
  }

  /** event handler value → template expression */
  handler(v) {
    let node = v;
    // _cache[0] || (_cache[0] = <fn>)
    if (node.type === 'LogicalExpression' && node.operator === '||') {
      const right = node.right;
      if (right.type === 'AssignmentExpression') node = right.right;
    }
    if (node.type === 'CallExpression' && node.callee.name === 'withModifiers') {
      const mods = node.arguments[1];
      const list = mods && mods.type === 'ArrayExpression' ? mods.elements.map(e => e.value) : [];
      return this.handler(node.arguments[0]) + ' MODS:' + list.join('.');
    }
    if (node.type === 'CallExpression' && node.callee.name === 'withKeys') {
      const keys = node.arguments[1];
      const list = keys && keys.type === 'ArrayExpression' ? keys.elements.map(e => e.value) : [];
      return this.handler(node.arguments[0]) + ' MODS:' + list.join('.');
    }
    if (node.type === 'ArrowFunctionExpression') {
      const params = (node.params || []).map(p => this.raw(p));
      const isEventOnly = params.length === 1 && params[0] === '$event';
      let body = node.body;
      if (body.type === 'BlockStatement') {
        const stmts = body.body;
        if (stmts.length === 1 && stmts[0].type === 'ExpressionStatement') body = stmts[0].expression;
        else return escapeAttr(this.expr(node));
      }
      if (isEventOnly || params.length === 0) return escapeAttr(this.expr(body));
      return escapeAttr(this.expr(node));
    }
    return escapeAttr(this.expr(node));
  }
}

/* -------------------------------------------------------------------- */

function matchVModel(key, v, self) {
  if (!key.startsWith('onUpdate:')) return null;
  const modelName = key.slice('onUpdate:'.length);
  let node = v;
  if (node.type === 'LogicalExpression' && node.operator === '||' && node.right.type === 'AssignmentExpression') {
    node = node.right.right;
  }
  if (node.type !== 'ArrowFunctionExpression') return null;
  const params = (node.params || []).map(p => p.name);
  if (params.length !== 1 || params[0] !== '$event') return null;
  let body = node.body;
  if (body.type === 'BlockStatement') {
    if (body.body.length !== 1 || body.body[0].type !== 'ExpressionStatement') return null;
    body = body.body[0].expression;
  }
  if (body.type !== 'AssignmentExpression' || body.operator !== '=') return null;
  if (body.right.type !== 'Identifier' || body.right.name !== '$event') return null;
  const target = self.expr(body.left);
  const dir = modelName === 'modelValue' ? 'v-model' : `v-model:${kebab(modelName)}`;
  return `${dir}="${target}"`;
}

function mergeIsProp(propsNode, isExpr) {
  return { type: 'ObjectExpression', properties: [], __isExpr: isExpr, start: 0, end: 0 };
}

export function propKey(p) {
  if (p.computed) return `[${p.key.name ?? p.key.value}]`;
  return p.key.type === 'Identifier' ? p.key.name : String(p.key.value);
}

export function kebab(s) {
  if (/[A-Z]/.test(s) && !/^[a-z]+([A-Z][a-z0-9]*)*$/.test(s)) return s;
  return s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function eventName(key) {
  // `onClick` -> `click`, `onUpdate:foo` handled by the caller. Modifiers were
  // compiled into withModifiers/withKeys wrappers, not into the prop name.
  const raw = key.slice(2);
  const lower = raw.charAt(0).toLowerCase() + raw.slice(1);
  return { name: kebab(lower), mods: '' };
}

function escapeText(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeAttr(s) {
  return s.replace(/"/g, "'");
}

/** Post-process the `\0MODS:` markers the handler printer leaves behind. */
export function applyHandlerModifiers(template) {
  return template.replace(/@([\w:-]+)="([^"]*?) MODS:([\w.]*)"/g, (_m, ev, body, mods) => {
    const suffix = mods ? '.' + mods : '';
    return `@${ev}${suffix}="${body}"`;
  }).replace(/ MODS:[\w.]*/g, '');
}


/** Identifiers the Vue compiler emits; they are never written by hand. */
export const COMPILER_HELPERS = new Set([
  'openBlock', 'createBlock', 'createElementBlock', 'createVNode', 'createBaseVNode', 'createElementVNode',
  'createTextVNode', 'createCommentVNode', 'createStaticVNode', 'createSlots', 'renderList', 'renderSlot',
  'withCtx', 'withDirectives', 'withModifiers', 'withKeys', 'withMemo', 'withScopeId',
  'resolveComponent', 'resolveDynamicComponent', 'resolveDirective', 'resolveFilter',
  'normalizeClass', 'normalizeStyle', 'normalizeProps', 'guardReactiveProps', 'toDisplayString', 'toHandlers',
  'Fragment', 'Teleport', 'Transition', 'TransitionGroup', 'KeepAlive', 'Suspense',
  'vModelText', 'vModelCheckbox', 'vModelRadio', 'vModelSelect', 'vModelDynamic', 'vShow',
  'unref', 'isRef', 'defineComponent', 'mergeProps', 'pushScopeId', 'popScopeId', 'setBlockTracking',
  '_export_sfc', 'markRaw',
]);

/**
 * How many sibling roots a rendered branch has. Lines at the shallowest
 * indentation that open a tag (or carry an interpolation) each count as one.
 */
function countRoots(markup) {
  const lines = markup.split('\n').filter(l => l.trim() !== '');
  if (lines.length === 0) return 0;
  const indents = lines.map(l => /^ */.exec(l)[0].length);
  const base = Math.min(...indents);
  let roots = 0;
  for (let i = 0; i < lines.length; i++) {
    if (indents[i] !== base) continue;
    const t = lines[i].trim();
    if (t.startsWith('</')) continue;
    if (t.startsWith('<') || t.startsWith('{{')) roots++;
  }
  return roots;
}

function escapeRe(s) {
  return s.replace(/[^A-Za-z0-9_-]/g, (c) => String.fromCharCode(92) + c);
}
