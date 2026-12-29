import { mapSelectorHeads, restoreDeepHead } from './deep-css.mjs';

const NL = '\n';
const BACKSLASH = '\\';

/** The bundle ships each CSS rule on one line; re-break it for readability. */
export function formatCss(css) {
  let depth = 0;
  let out = '';
  let i = 0;
  let inStr = null;
  const nl = () => { out += NL + '  '.repeat(depth); };
  const skipWs = () => { while (i < css.length && /\s/.test(css[i])) i++; };

  while (i < css.length) {
    const c = css[i];
    if (inStr) {
      out += c;
      if (c === BACKSLASH) out += css[++i] ?? '';
      else if (c === inStr) inStr = null;
      i++;
      continue;
    }
    if (c === '"' || c === "'") { inStr = c; out += c; i++; continue; }
    if (c === '{') { depth++; out += ' {'; i++; skipWs(); nl(); continue; }
    if (c === '}') {
      depth--;
      out = out.replace(/[ \t]+$/, '');
      if (!out.endsWith(NL)) out += NL;
      out += '  '.repeat(depth) + '}';
      i++; skipWs();
      if (depth > 0) nl(); else out += NL;
      continue;
    }
    if (c === ';') { out += ';'; i++; skipWs(); nl(); continue; }
    if (c === ',' && depth === 0) { out += ','; i++; skipWs(); nl(); continue; }
    out += c; i++;
  }

  return out
    .split(NL)
    .filter((line, idx, arr) => line.trim() !== '' || (arr[idx - 1] ?? '').trim() !== '')
    .join(NL)
    .trim();
}

/**
 * Undo what `<style scoped>` compiled to: drop the `[data-v-hash]` attribute
 * vite added and put `:deep()` back where the attribute's position says the
 * source had it (see `deep-css.mjs`).
 */
export function unscopeCss(rule, scopeId) {
  let out = mapSelectorHeads(rule, (head) =>
    head.includes(`[${scopeId}]`) ? ` ${restoreDeepHead(head)} ` : head
  );
  out = out.split(`[${scopeId}]`).join('');
  out = out.replace(/:where\(\)\s*/g, '');
  out = out.replace(/\s{2,}/g, ' ');
  return formatCss(out);
}
