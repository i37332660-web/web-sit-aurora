import { app } from 'electron';
const step = async (name, fn) => {
  try { const r = await fn(); console.log('OK  ', name, r === undefined ? '' : String(r).slice(0, 60)); }
  catch (e) { console.log('FAIL', name, '::', e.message); }
};
await step('import zod', async () => (await import('zod')).z !== undefined);
await step('import electron-log/main', async () => typeof (await import('electron-log/main')).default);
await step('import electron-store', async () => typeof (await import('electron-store')).default);
await step('import @sentry/electron/main', async () => typeof (await import('@sentry/electron/main')).init);
await step('import electron-updater', async () => typeof (await import('electron-updater')).NsisUpdater);
await step('import xxhash-wasm', async () => typeof (await import('xxhash-wasm')).default);
await step('import @vscode/sudo-prompt', async () => typeof (await import('@vscode/sudo-prompt')).default);
await step('new Store', async () => {
  const { default: Store } = await import('electron-store');
  const s = new Store({ name: 'probe' });
  s.set('k', 1);
  return s.get('k');
});
app.quit();
