import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";

const PERMISSIONS_BYTES = Buffer.from([1, 3, 4, 255]);

export async function writeServerPermissions(cacheParent, logger) {
  const cacheRoot = join(cacheParent, "cache");
  try {
    const s = await stat(cacheRoot);
    if (!s.isDirectory()) {
      logger.debug("writeServerPermissions: cache path is not a directory", { cacheRoot });
      return { written: 0, failed: 0 };
    }
  } catch {
    return { written: 0, failed: 0 };
  }
  let entries;
  try {
    entries = await readdir(cacheRoot, { withFileTypes: true });
  } catch (err) {
    logger.warn("writeServerPermissions: readdir failed", {
      cacheRoot,
      error: err instanceof Error ? err.message : String(err)
    });
    return { written: 0, failed: 1 };
  }
  let written = 0;
  let failed = 0;
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const permissionsPath = join(cacheRoot, entry.name, "permissions");
    try {
      await writeFile(permissionsPath, PERMISSIONS_BYTES);
      written++;
      logger.debug("writeServerPermissions: wrote", { path: permissionsPath });
    } catch (err) {
      if (await hasCorrectPermissionsBytes(permissionsPath)) {
        logger.debug("writeServerPermissions: write denied but content already correct", {
          path: permissionsPath
        });
        continue;
      }
      failed++;
      logger.warn("writeServerPermissions: write failed", {
        path: permissionsPath,
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }
  return { written, failed };
}

async function hasCorrectPermissionsBytes(path) {
  try {
    const existing = await readFile(path);
    return existing.equals(PERMISSIONS_BYTES);
  } catch {
    return false;
  }
}
