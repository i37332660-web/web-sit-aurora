import { execFile } from "node:child_process";
import { statfs } from "node:fs/promises";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

function parseLogicalDisks(json) {
  let parsed;
  try {
    parsed = JSON.parse(json);
  } catch {
    return [];
  }
  const rows = Array.isArray(parsed) ? parsed : [parsed];
  const out = [];
  for (const row of rows) {
    if (typeof row !== "object" || row === null) continue;
    const rec = row;
    const deviceId = typeof rec["DeviceID"] === "string" ? rec["DeviceID"].toUpperCase() : null;
    if (deviceId === null || !/^[A-Z]:$/.test(deviceId)) continue;
    const driveType = Number(rec["DriveType"]);
    const freeRaw = rec["FreeSpace"];
    const freeNum = freeRaw === null || freeRaw === void 0 ? NaN : Number(freeRaw);
    out.push({
      disk: deviceId,
      driveType: Number.isFinite(driveType) ? driveType : 0,
      freeBytes: Number.isFinite(freeNum) ? freeNum : null
    });
  }
  return out;
}

export async function queryLogicalDisks(logger) {
  if (process.platform !== "win32") {
    logger.debug("winDisks: skipping CIM on non-windows platform", { platform: process.platform });
    return null;
  }
  try {
    const { stdout } = await execFileAsync(
      "powershell.exe",
      [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        "Get-CimInstance Win32_LogicalDisk | Select-Object DeviceID,DriveType,FreeSpace | ConvertTo-Json -Compress"
      ],
      { windowsHide: true, timeout: 8e3 }
    );
    const disks = parseLogicalDisks(stdout);
    return disks.length > 0 ? disks : null;
  } catch (err) {
    logger.warn("winDisks: CIM query failed, falling back to native probe", {
      error: err instanceof Error ? err.message : String(err)
    });
    return null;
  }
}

export async function probeFreeBytes(diskRoot, logger) {
  try {
    const stats = await statfs(diskRoot);
    return stats.bsize * stats.bavail;
  } catch (err) {
    logger.debug("winDisks: statfs failed", {
      diskRoot,
      error: err instanceof Error ? err.message : String(err)
    });
    return null;
  }
}
