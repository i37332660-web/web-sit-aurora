/** Recover `src/i18n/launcher/*.json` from the locale chunks vite emitted. */
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';

const ASSETS = 'D:/ShadowLaunch/old/out/renderer/assets';
const OUT = 'D:/ShadowLaunch/src/i18n/launcher';

const CHUNKS = {
  ru: 'global-tzvYTt8X.js',
  de: 'de-CQ_jBSER.js',
  en: 'en-DUuvZfWF.js',
  es: 'es-aLBFRu2j.js',
  pl: 'pl-CdOTATOF.js',
  pt: 'pt-CkiK0T-r.js',
  uk: 'uk-eCvYwjZg.js',
  sr_Latn: 'sr_Latn--KnrkoiJ.js',
};

fs.mkdirSync(OUT, { recursive: true });

for (const [code, file] of Object.entries(CHUNKS)) {
  const src = fs.readFileSync(path.join(ASSETS, file), 'utf8');
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module' });

  let payload = null;
  for (const st of ast.body) {
    if (st.type !== 'VariableDeclaration') continue;
    for (const d of st.declarations) {
      if (d.id.name !== 'launcher' || !d.init) continue;
      // `JSON.parse(`{...}`)` for big locales, a plain object for small ones
      if (d.init.type === 'CallExpression' && d.init.arguments[0]) {
        const arg = d.init.arguments[0];
        const text = arg.type === 'TemplateLiteral' ? arg.quasis[0].value.cooked : arg.value;
        payload = JSON.parse(text);
      } else {
        payload = JSON.parse(src.slice(d.init.start, d.init.end).replace(/(\w+):/g, '"$1":'));
      }
    }
  }
  if (payload === null) { console.log(`!! ${code}: no 'launcher' export in ${file}`); continue; }
  const outFile = path.join(OUT, `${code}.json`);
  fs.writeFileSync(outFile, JSON.stringify({ launcher: payload }, null, 2) + '\n', 'utf8');
  console.log(`${code}.json  ${Object.keys(payload).length} sections  ${(fs.statSync(outFile).size / 1024).toFixed(0)} KB`);
}
