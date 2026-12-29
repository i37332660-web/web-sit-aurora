import { setDefaultResultOrder } from "node:dns";
import { chmodSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join } from "node:path";
import { app, session } from "electron";
import { buildContainer } from "./di/buildContainer";
import { parseEnv } from "./env/parseEnv";
import { LEGACY_DATA_DIR } from "./game/launchConfig";
import { acquireSingleInstanceLock, AppKernel } from "./kernel/AppKernel";
import { registerPrivilegedSchemes } from "./protocols/assetProtocol";
import { ElectronStoreAdapter } from "./storage/ElectronStoreAdapter";

registerPrivilegedSchemes();

setDefaultResultOrder("ipv4first");

app.setPath("userData", join(app.getPath("appData"), LEGACY_DATA_DIR));

try {
  const bootEnv = parseEnv();
  const bootPrefs = new ElectronStoreAdapter({ name: `prefs.${bootEnv.releaseChannel}` });
  if (bootPrefs.get("settings.disableHardwareAcceleration", false)) {
    app.disableHardwareAcceleration();
  }
} catch {
}

const container = buildContainer();

const startupLogger = container.resolve("loggerFactory").createLogger("startup");

process.on("uncaughtException", (err) => {
  startupLogger.error("early uncaught exception", {
    error: err instanceof Error ? err.stack ?? err.message : String(err)
  });
});

process.on("unhandledRejection", (reason) => {
  startupLogger.error("early unhandled rejection", {
    error: reason instanceof Error ? reason.stack ?? reason.message : String(reason)
  });
});

if (process.platform === "win32") {
  const staleRootsPem = join(homedir(), ".local", "win-ca", "pem", "roots.pem");
  try {
    chmodSync(staleRootsPem, 438);
    rmSync(staleRootsPem, { force: true });
  } catch {
  }
  try {
    const requireCjs = createRequire(import.meta.url);
    const winca = requireCjs("win-ca");
    winca.inject("+");
    startupLogger.info("system Windows certificates loaded (win-ca)");
  } catch (err) {
    startupLogger.error("win-ca cert injection failed", {
      error: err instanceof Error ? err.message : String(err)
    });
  }
}

const isPrimary = acquireSingleInstanceLock({
  logger: startupLogger,
  onSecondInstance: (argv, workingDir) => {
    kernel.handleSecondInstance(argv, workingDir);
  }
});

if (!isPrimary) {
  app.exit(0);
}

const kernel = new AppKernel(container);

void app.whenReady().then(() => {
  void session.defaultSession.clearHostResolverCache();
  return kernel.start();
}).catch((err) => {
  kernel.crashStart(err);
});
