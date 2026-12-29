import { stat } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { spawn } from "node:child_process";
import { shell } from "electron";
import { isIP } from "node:net";

const OFFICIAL_FIVEM_URL = "https://fivem.net/";
const PREFS_SERVER_KEY = "aurora.fivemServerAddress";

export class FiveMService {
  constructor({ auth, install, prefs, logger, serverAddress }) {
    this.auth = auth;
    this.install = install;
    this.prefs = prefs;
    this.logger = logger;
    this.serverAddress = String(
      this.prefs.get(PREFS_SERVER_KEY, serverAddress || "") || ""
    ).trim();
  }

  auth;
  install;
  prefs;
  logger;
  serverAddress;
  launching = false;

  getStatus() {
    const install = this.install.get();
    return {
      authenticated: this.auth.getSnapshot().state === "signed-in",
      gtaInstalled: install !== null,
      fivemInstalled: this.resolveFiveMPath() !== null,
      serverConfigured: isValidServerAddress(this.serverAddress)
    };
  }

  async setServerAddress(address) {
    const normalized = String(address || "").trim();
    if (!isValidServerAddress(normalized)) {
      return { ok: false, message: "Укажи адрес сервера в формате host:port." };
    }
    this.serverAddress = normalized;
    this.prefs.set(PREFS_SERVER_KEY, normalized);
    this.logger.info("Aurora FiveM server address configured", { address: normalized });
    return { ok: true, message: "Адрес сервера сохранён." };
  }

  async launch() {
    if (this.launching) return { status: "busy" };
    this.launching = true;
    try {
      if (process.platform !== "win32") return { status: "unsupported-platform" };

      const user = await this.auth.fetchUser();
      if (!user.ok) return { status: "needs-auth" };

      let gtaInstall = this.install.get();
      if (gtaInstall === null) {
        const candidates = await this.install.detect();
        const candidate = candidates[0];
        if (candidate) {
          const saved = await this.install.setPath(candidate);
          if (saved.ok) gtaInstall = this.install.get();
        }
      }
      if (gtaInstall === null) return { status: "needs-gta" };

      const validation = await this.install.validate(gtaInstall.path);
      if (!validation.ok) return { status: "needs-gta" };

      if (!isValidServerAddress(this.serverAddress)) {
        return { status: "server-not-configured" };
      }

      const executable = this.resolveFiveMPath();
      if (executable === null) {
        await shell.openExternal(OFFICIAL_FIVEM_URL);
        return { status: "install-required" };
      }

      const child = spawn(executable, ["+connect", this.serverAddress], {
        detached: true,
        stdio: "ignore",
        windowsHide: false
      });
      child.once("error", (error) => {
        this.logger.error("FiveM process failed to start", {
          error: error instanceof Error ? error.message : String(error)
        });
      });
      child.unref();
      this.logger.info("FiveM launch requested", { server: this.serverAddress });
      return { status: "launched" };
    } catch (error) {
      this.logger.error("FiveM launch failed", {
        error: error instanceof Error ? error.message : String(error)
      });
      return { status: "failed" };
    } finally {
      this.launching = false;
    }
  }

  resolveFiveMPath() {
    const localAppData = process.env.LOCALAPPDATA || join(homedir(), "AppData", "Local");
    const candidates = [
      join(localAppData, "FiveM", "FiveM.exe"),
      join(localAppData, "FiveM", "FiveM.app", "FiveM.exe")
    ];
    // The launcher only accepts the standard per-user Cfx.re installation.
    // It never downloads, replaces, or modifies FiveM binaries.
    for (const candidate of candidates) {
      try {
        const result = stat(candidate);
        // stat is asynchronous; use the known standard path and validate it
        // synchronously in resolveFiveMPathSync below instead.
        void result;
      } catch {
      }
    }
    return this.resolveFiveMPathSync(candidates);
  }

  resolveFiveMPathSync(candidates) {
    // require is intentionally avoided in the renderer; this method runs only
    // in Electron's main process.
    const { existsSync, statSync } = require("node:fs");
    for (const candidate of candidates) {
      try {
        if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
      } catch {
      }
    }
    return null;
  }
}

function isValidServerAddress(value) {
  if (typeof value !== "string" || value.length < 3 || value.length > 255) return false;
  const ipv6 = value.match(/^\[([0-9a-f:]+)\]:(\d{1,5})$/i);
  const hostPort = value.match(/^([a-z0-9.-]+):(\d{1,5})$/i);
  const match = ipv6 || hostPort;
  if (!match) return false;
  const host = match[1];
  const port = Number(match[2]);
  if (!Number.isInteger(port) || port < 1 || port > 65535) return false;
  if (isIP(host) === 6) return Boolean(ipv6);
  if (isIP(host) === 4) return !ipv6;
  if (ipv6) return false;
  if (host.length > 253 || host.startsWith(".") || host.endsWith(".")) return false;
  return host.split(".").every((label) =>
    label.length > 0 &&
    label.length <= 63 &&
    /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(label)
  );
}
