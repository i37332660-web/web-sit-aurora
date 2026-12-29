import { constants } from "node:fs";
import { access, mkdir, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";

export function buildFixPermissionsCommand(paths) {
  const perPath = (p) => [
    `if not exist "${p}" ( mkdir "${p}" )`,
    `icacls "${p}" /inheritance:r /grant:r *S-1-1-0:F /t`,
    `icacls "${p}" /inheritance:r /grant:r *S-1-1-0:(OI)(CI)F /t`
  ];
  return `cmd /c "${paths.flatMap(perPath).join(" & ")}"`;
}

const ACL_CODES = /* @__PURE__ */ new Set(["EPERM", "EACCES"]);

export function isAclErrorCode(code) {
  return ACL_CODES.has(code);
}

export function fsErrorCode(err) {
  return err instanceof Error && "code" in err ? String(err.code) : "";
}

export async function probeWritableDirs(dirs, logger) {
  const broken = [];
  for (const dir of dirs) {
    try {
      await mkdir(dir, { recursive: true });
    } catch (err) {
      const code = fsErrorCode(err);
      if (isAclErrorCode(code)) {
        broken.push({ path: dir, code, kind: "dir" });
      } else {
        logger.warn("writableProbe: mkdir failed with non-ACL error", { dir, code });
      }
      continue;
    }
    const testFile = join(dir, ".write_test");
    try {
      await writeFile(testFile, "test");
    } catch (err) {
      const code = fsErrorCode(err);
      if (isAclErrorCode(code)) {
        broken.push({ path: dir, code, kind: "dir" });
      } else {
        logger.warn("writableProbe: write test failed with non-ACL error", { dir, code });
      }
      continue;
    } finally {
      try {
        await unlink(testFile);
      } catch {
      }
    }
  }
  return broken;
}

export async function probeWritableFiles(files, logger) {
  const broken = [];
  for (const file of files) {
    try {
      const handle = await open(file, "r+");
      await handle.close();
    } catch (err) {
      const code = fsErrorCode(err);
      if (code === "ENOENT") continue;
      if (isAclErrorCode(code)) {
        broken.push({ path: file, code, kind: "file" });
      } else {
        logger.warn("writableProbe: file open failed with non-ACL error", { file, code });
      }
    }
  }
  return broken;
}

function errMsg(err) {
  return err instanceof Error ? err.message : String(err);
}

async function tryPrepare(folder) {
  try {
    await mkdir(folder, { recursive: true });
    await access(folder, constants.W_OK);
    return null;
  } catch (err) {
    return err;
  }
}

function runElevated(command, deps) {
  return new Promise((resolve) => {
    deps.sudoExec(command, { name: "Majestic Launcher" }, (error, stdout, stderr) => {
      if (error) {
        deps.logger.warn("ensureWritableDir: elevated repair failed", {
          error: error.message,
          stdout: stdout?.toString(),
          stderr: stderr?.toString()
        });
        resolve(false);
      } else {
        resolve(true);
      }
    });
  });
}

export async function ensureWritableDir(folder, deps) {
  const firstError = await tryPrepare(folder);
  if (firstError === null) return true;
  if (!isAclErrorCode(fsErrorCode(firstError)) || process.platform !== "win32") {
    deps.logger.warn("ensureWritableDir: folder not usable", {
      folder,
      error: errMsg(firstError)
    });
    return false;
  }
  deps.logger.info("ensureWritableDir: requesting elevation", { folder });
  if (!await runElevated(buildFixPermissionsCommand([folder]), deps)) return false;
  const retryError = await tryPrepare(folder);
  if (retryError === null) {
    deps.logger.info("ensureWritableDir: repaired via elevation", { folder });
    return true;
  }
  deps.logger.warn("ensureWritableDir: still not usable after elevation", {
    folder,
    error: errMsg(retryError)
  });
  return false;
}
