/**
 * `:deep()` restoration.
 *
 * `<style scoped>` compiles to attribute selectors, and *where* vite puts the
 * attribute is the only trace of `:deep()` left in the bundle:
 *
 *   .a .b          →  .a .b[data-v-x]        (plain scoped rule)
 *   .a :deep(.b)   →  .a[data-v-x] .b        (deep rule)
 *
 * Dropping the attribute without looking at its position turns the second form
 * back into the first, and the rule then stops matching anything the component
 * did not render itself — which is exactly what SVG injected through `v-html`
 * (every `UiIcon`) and every third-party component's internals are.
 */

const SCOPE_ATTR = /\[data-v-[0-9a-f]+\]/;

/** Split a selector list on top-level commas. */
export function splitSelectorList(head) {
  const parts = [];
  let depth = 0, start = 0, inStr = null;
  for (let i = 0; i < head.length; i++) {
    const c = head[i];
    if (inStr) { if (c === '\\') i++; else if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'") { inStr = c; continue; }
    if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth--;
    else if (c === ',' && depth === 0) { parts.push(head.slice(start, i)); start = i + 1; }
  }
  parts.push(head.slice(start));
  return parts;
}

/** Break a selector into compound selectors and the combinators between them. */
function tokenize(sel) {
  const tokens = [];
  let buf = '', depth = 0, inStr = null;
  const flush = () => { if (buf.trim()) tokens.push({ type: 'compound', text: buf.trim() }); buf = ''; };
  for (let i = 0; i < sel.length; i++) {
    const c = sel[i];
    if (inStr) { buf += c; if (c === '\\') buf += sel[++i] ?? ''; else if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'") { inStr = c; buf += c; continue; }
    if (c === '(' || c === '[') { depth++; buf += c; continue; }
    if (c === ')' || c === ']') { depth--; buf += c; continue; }
    if (depth === 0 && /\s/.test(c)) { flush(); if (tokens.at(-1)?.type !== 'combinator') tokens.push({ type: 'combinator', text: ' ' }); continue; }
    if (depth === 0 && (c === '>' || c === '+' || c === '~')) {
      flush();
      if (tokens.at(-1)?.type === 'combinator') tokens.pop();
      tokens.push({ type: 'combinator', text: c });
      continue;
    }
    buf += c;
  }
  flush();
  while (tokens.at(-1)?.type === 'combinator') tokens.pop();
  return tokens;
}

/**
 * Rewrite one selector back to its source form: strips the scope attribute and,
 * when it did not sit on the last compound, wraps the rest in `:deep(...)`.
 */
export function restoreDeepSelector(sel) {
  const tokens = tokenize(sel);
  const carrier = tokens.findIndex(t => t.type === 'compound' && SCOPE_ATTR.test(t.text));
  if (carrier === -1) return sel.trim();

  const strip = (t) => t.replace(new RegExp(SCOPE_ATTR.source, 'g'), '');
  const isLast = !tokens.slice(carrier + 1).some(t => t.type === 'compound');
  if (isLast) return tokens.map(t => t.type === 'combinator' ? (t.text === ' ' ? ' ' : ` ${t.text} `) : strip(t.text)).join('').replace(/\s+/g, ' ').trim();

  const head = tokens.slice(0, carrier + 1).map(t => t.type === 'combinator' ? (t.text === ' ' ? ' ' : ` ${t.text} `) : strip(t.text)).join('');
  const sep = tokens[carrier + 1];
  const rest = tokens.slice(carrier + 2).map(t => t.type === 'combinator' ? (t.text === ' ' ? ' ' : ` ${t.text} `) : strip(t.text)).join('');
  const headText = strip(head).trim();
  const combinator = sep.text === ' ' ? ' ' : ` ${sep.text} `;
  // `[data-v-x] .b` — the whole selector was a bare `:deep(...)`
  if (headText === '') return `:deep(${rest.trim()})`.replace(/\s+/g, ' ');
  return `${headText}${combinator}:deep(${rest.trim()})`.replace(/\s+/g, ' ');
}

/** Apply `restoreDeepSelector` to every selector in a rule's selector list. */
export function restoreDeepHead(head) {
  return splitSelectorList(head).map(s => restoreDeepSelector(s)).join(', ');
}

/**
 * Walk a stylesheet and hand every selector head (not at-rule preludes) to
 * `fn`, splicing the result back in. Nested blocks are visited too.
 */
export function mapSelectorHeads(css, fn) {
  let out = '', i = 0, start = 0, depth = 0, inStr = null;
  while (i < css.length) {
    const c = css[i];
    if (inStr) { if (c === '\\') i++; else if (c === inStr) inStr = null; i++; continue; }
    if (c === '"' || c === "'") { inStr = c; i++; continue; }
    if (c === '/' && css[i + 1] === '*') { const end = css.indexOf('*/', i + 2); i = end === -1 ? css.length : end + 2; continue; }
    if (c === '{') {
      const head = css.slice(start, i);
      out += head.trimStart().startsWith('@') ? head : fn(head);
      out += '{';
      depth++; i++; start = i; continue;
    }
    if (c === '}' || c === ';') {
      out += css.slice(start, i + 1);
      if (c === '}') depth--;
      i++; start = i; continue;
    }
    i++;
  }
  return out + css.slice(start);
}

export { SCOPE_ATTR };
