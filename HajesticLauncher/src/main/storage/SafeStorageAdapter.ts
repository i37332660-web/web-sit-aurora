import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { safeStorage } from "electron";

const KEY_PATTERN = /^[A-Za-z0-9_-]+$/;

export class SafeStorageAdapter {
  constructor(opts) {
    this.opts = opts;
  }
  opts;
  isAvailable() {
    return safeStorage.isEncryptionAvailable();
  }
  set(key, value) {
    if (!this.isAvailable()) {
      this.opts.logger.warn("SecureStorage: encryption unavailable; refusing to persist secret", {
        key
      });
      return false;
    }
    const filePath = this.pathFor(key);
    try {
      const encrypted = safeStorage.encryptString(value);
      mkdirSync(dirname(filePath), { recursive: true });
      writeFileSync(filePath, encrypted);
      return true;
    } catch (err) {
      this.opts.logger.error("SecureStorage: write failed", { key, error: serializeError(err) });
      return false;
    }
  }
  get(key) {
    if (!this.isAvailable()) return null;
    const filePath = this.pathFor(key);
    let buffer;
    try {
      buffer = readFileSync(filePath);
    } catch (err) {
      if (isNotFound(err)) return null;
      this.opts.logger.error("SecureStorage: read failed", { key, error: serializeError(err) });
      return null;
    }
    try {
      return safeStorage.decryptString(buffer);
    } catch (err) {
      this.opts.logger.error("SecureStorage: decrypt failed", { key, error: serializeError(err) });
      return null;
    }
  }
  delete(key) {
    const filePath = this.pathFor(key);
    try {
      rmSync(filePath, { force: true });
    } catch (err) {
      this.opts.logger.error("SecureStorage: delete failed", { key, error: serializeError(err) });
    }
  }
  pathFor(key) {
    if (!KEY_PATTERN.test(key))
      throw new Error(`SecureStorage: invalid key "${key}". Must match ${KEY_PATTERN.toString()}.`);
    return join(this.opts.storageDir, `${key}.enc`);
  }
}

function isNotFound(err) {
  return typeof err === "object" && err !== null && "code" in err && err.code === "ENOENT";
}

function serializeError(err) {
  if (err instanceof Error) {
    const code = err.code;
    return { message: err.message, code: typeof code === "string" ? code : void 0 };
  }
  return { message: String(err) };
}
