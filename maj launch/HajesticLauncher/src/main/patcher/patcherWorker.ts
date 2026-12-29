import { createRequire } from "node:module";
const requireFromHere = createRequire(import.meta.url);
const parentPort = process.parentPort;
if (!parentPort) {
  process.stderr.write("patcherWorker: process.parentPort missing, exiting\n");
  process.exit(2);
}
parentPort.on("message", (event) => {
  try {
    const message = event.data;
    if (typeof message !== "object" || message === null || typeof message.launchConfigPath !== "string") {
      parentPort.postMessage({
        success: false,
        error: "ERR_WORKER_BAD_INPUT"
      });
      return;
    }
    const { launchConfigPath } = message;
    const addon = requireFromHere("majestic-patcher");
    const result = addon.patchMultiplayer(launchConfigPath);
    parentPort.postMessage({
      success: result.success,
      error: typeof result.error === "string" ? result.error : ""
    });
  } catch (err) {
    parentPort.postMessage({
      success: false,
      error: err instanceof Error ? err.message : String(err)
    });
  } finally {
    setImmediate(() => {
      process.exit(0);
    });
  }
});
