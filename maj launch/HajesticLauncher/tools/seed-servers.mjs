/**
 * Seed the local masterlist from the real one, so server names — and therefore
 * the `icons/launcher/server-icons/<slug>.svg` the UI derives from them —
 * actually resolve.
 */
import fs from 'node:fs';

const REGIONS = ['ru', 'eu', 'test'];
const PROJECTS = ['majestic', 'russiaonline'];

const seen = new Map();
for (const region of REGIONS) {
  for (const project of PROJECTS) {
    const url = `https://api.majestic-files.net/meta/servers?project=${project}&region=${region}`;
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'MajesticPublicAgent', Accept: 'application/json' } });
      if (!res.ok) { console.log(`  ${region}/${project}: HTTP ${res.status}`); continue; }
      const body = await res.json();
      const list = body?.result?.servers ?? body?.servers ?? [];
      for (const s of list) if (!seen.has(s.id)) seen.set(s.id, s);
      console.log(`  ${region}/${project}: ${list.length} servers`);
    } catch (e) {
      console.log(`  ${region}/${project}: ${e.message}`);
    }
  }
}

const servers = [...seen.values()];
console.log(`\n${servers.length} unique servers`);

// The launcher hides anything explicitly flagged `showInLauncher: false`; keep
// the flag as the backend sends it but make sure the demo has visible entries.
for (const s of servers) {
  s.extras ??= {};
  if (s.extras.showInLauncher === false) s.extras.showInLauncher = true;
  if (s.project === 'russiaonline') s.extras.project = 'ro';
  else s.extras.project ??= 'majestic';
}

fs.writeFileSync('D:/ShadowLaunch/server/data/servers.json',
  JSON.stringify({ servers }, null, 2) + '\n', 'utf8');

const slugs = [...new Set(servers.filter(s => !s.isTest).map(s => s.name.toLowerCase().split(' ').join('_')))];
console.log('\nserver-icon slugs:', slugs.join(', '));
fs.writeFileSync('server-slugs.json', JSON.stringify(slugs, null, 2), 'utf8');
