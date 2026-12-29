import { exec, execFile } from "node:child_process";
import { promisify } from "node:util";

const execAsync = promisify(exec);

const execFileAsync = promisify(execFile);

export async function readRegSz(rootKey, valueName, logger) {
  if (process.platform !== "win32") {
    logger.debug("winRegistry: skipping on non-windows platform", { platform: process.platform });
    return null;
  }
  const cmd = `reg query "${rootKey}" /v "${valueName}"`;
  try {
    const { stdout } = await execAsync(cmd, { windowsHide: true, timeout: 5e3 });
    const escapedName = valueName.replace(/[$()*+.?[\\\]^{|}]/g, "\\$&");
    const pattern = new RegExp(`${escapedName}\\s+REG_SZ\\s+(.+?)\\s*$`, "m");
    const match = pattern.exec(stdout);
    if (match?.[1] === void 0) {
      logger.debug("winRegistry: value not present in stdout", { rootKey, valueName });
      return null;
    }
    const value = match[1].trim();
    if (value.length === 0) return null;
    return value;
  } catch (err) {
    logger.debug("winRegistry: reg query failed (likely key/value missing)", {
      rootKey,
      valueName,
      error: err instanceof Error ? err.message : String(err)
    });
    return null;
  }
}

export async function writeRegSz(rootKey, valueName, value, logger) {
  if (process.platform !== "win32") {
    logger.debug("winRegistry: skipping write on non-windows platform", {
      platform: process.platform
    });
    return false;
  }
  try {
    await execFileAsync(
      "reg.exe",
      ["add", rootKey, "/v", valueName, "/t", "REG_SZ", "/d", value, "/f"],
      { windowsHide: true, timeout: 5e3 }
    );
    return true;
  } catch (err) {
    logger.warn("winRegistry: reg add failed", {
      rootKey,
      valueName,
      error: err instanceof Error ? err.message : String(err)
    });
    return false;
  }
}
