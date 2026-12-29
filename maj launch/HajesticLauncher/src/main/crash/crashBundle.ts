import { createReadStream, createWriteStream } from "node:fs";
import { stat } from "node:fs/promises";
import { ZipArchive } from "archiver";
import { CRASH_DUMP_BUNDLE_NAME } from "./crashInfo";

export async function buildCrashBundle(zipPath, sources, deps) {
  const presentSources = [];
  for (const source of sources) {
    const exists = await fileExists(source.diskPath);
    if (!exists) {
      if (source.required) {
        throw new Error(
          `crashBundler: required source missing: ${source.archiveName} (${source.diskPath})`
        );
      }
      deps.logger.debug("crashBundler: optional source missing, skipping", {
        archiveName: source.archiveName,
        diskPath: source.diskPath
      });
      continue;
    }
    presentSources.push(source);
  }
  const output = createWriteStream(zipPath);
  const archive = new ZipArchive({ zlib: { level: 6 } });
  const closed = new Promise((resolve, reject) => {
    output.on("close", resolve);
    output.on("error", reject);
    archive.on("warning", (err) => {
      deps.logger.warn("crashBundler: archive warning", { error: err.message });
    });
    archive.on("error", reject);
  });
  archive.pipe(output);
  for (const source of presentSources) {
    archive.append(createReadStream(source.diskPath), { name: source.archiveName });
  }
  await archive.finalize();
  await closed;
  const stats = await stat(zipPath);
  return {
    zipPath,
    bytes: stats.size,
    entries: presentSources.map((s) => s.archiveName)
  };
}

export function buildBundleSources(args) {
  const sources = [
    { archiveName: CRASH_DUMP_BUNDLE_NAME, diskPath: args.minidumpPath, required: true }
  ];
  if (args.clientLogPath !== void 0) {
    sources.push({ archiveName: "client.log", diskPath: args.clientLogPath, required: false });
  }
  if (args.launcherLogPath !== void 0) {
    sources.push({ archiveName: "launcher.log", diskPath: args.launcherLogPath, required: false });
  }
  if (args.patcherLogPath !== void 0) {
    sources.push({ archiveName: "patcher.log", diskPath: args.patcherLogPath, required: false });
  }
  if (args.lastnodesPath !== void 0) {
    sources.push({ archiveName: "lastnodes.bin", diskPath: args.lastnodesPath, required: false });
  }
  return sources;
}

async function fileExists(path) {
  try {
    const stats = await stat(path);
    return stats.isFile();
  } catch {
    return false;
  }
}
