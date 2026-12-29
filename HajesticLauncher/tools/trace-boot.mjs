/** Runs the built main bundle with a handler that prints any startup throw. */
process.on('uncaughtException', (e) => {
  console.error('=== UNCAUGHT ===');
  console.error(e && e.stack ? e.stack : e);
  process.exit(1);
});
process.on('unhandledRejection', (e) => {
  console.error('=== UNHANDLED REJECTION ===');
  console.error(e && e.stack ? e.stack : e);
});
await import('../out/main/index.js');
