import { spawnSync } from "node:child_process";
import { assertValidArgv } from "../security/argv";

export function parseLibraryFolders(content) {
  if (typeof content !== "string" || content.length === 0) return [];
  const libraries = [];
  const len = content.length;
  const rootOpen = content.indexOf("{");
  if (rootOpen === -1) return [];
  let i = rootOpen + 1;
  while (i < len) {
    while (i < len && /\s/.test(content.charAt(i))) i++;
    if (i >= len) break;
    if (content.charAt(i) === "}") break;
    if (content.charAt(i) !== '"') {
      i++;
      continue;
    }
    const keyEnd = content.indexOf('"', i + 1);
    if (keyEnd === -1) break;
    const key = content.slice(i + 1, keyEnd);
    i = keyEnd + 1;
    while (i < len && /\s/.test(content.charAt(i))) i++;
    if (i >= len || content.charAt(i) !== "{") {
      continue;
    }
    const blockStart = i;
    let depth = 1;
    i = blockStart + 1;
    while (i < len && depth > 0) {
      const ch = content.charAt(i);
      if (ch === "{") depth++;
      else if (ch === "}") depth--;
      i++;
    }
    if (depth !== 0) break;
    const blockContent = content.slice(blockStart + 1, i - 1);
    if (!/^\d+$/.test(key)) continue;
    const lib = parseLibraryBlock(blockContent);
    if (lib) libraries.push(lib);
  }
  return libraries;
}

function parseLibraryBlock(block) {
  const pathMatch = /"path"\s+"((?:[^"\\]|\\.)*)"/.exec(block);
  if (!pathMatch?.[1]) return null;
  const rawPath = pathMatch[1].replace(/\\\\/g, "\\");
  const appsHeader = /"apps"\s*\{/.exec(block);
  const appIds = /* @__PURE__ */ new Set();
  if (appsHeader) {
    const startIdx = appsHeader.index + appsHeader[0].length;
    let depth = 1;
    let j = startIdx;
    while (j < block.length && depth > 0) {
      const ch = block.charAt(j);
      if (ch === "{") depth++;
      else if (ch === "}") depth--;
      j++;
    }
    const appsContent = block.slice(startIdx, j - 1);
    for (const m of appsContent.matchAll(/"(\d+)"\s+"-?\d+"/g)) {
      if (m[1]) appIds.add(m[1]);
    }
  }
  return { path: rawPath, appIds };
}

export function findAppLibrary(libraries, appId) {
  for (const lib of libraries) {
    if (lib.appIds.has(appId)) return lib;
  }
  return null;
}

export function readSteamInstallPath() {
  if (process.platform !== "win32") {
    return null;
  }
  const argv = ["query", "HKCU\\Software\\Valve\\Steam", "/v", "SteamPath"];
  assertValidArgv(argv);
  const result = spawnSync("reg.exe", argv, {
    encoding: "utf8",
    // stdio не наследуем — читаем stdout, а stderr трактуем как тихий
    // отказ (например «ERROR: The system was unable to find the
    // specified registry key», когда Steam не установлен).
    stdio: ["ignore", "pipe", "pipe"]
  });
  if (result.status !== 0) {
    return null;
  }
  const match = /SteamPath\s+REG_SZ\s+(.+)/.exec(result.stdout);
  const steamPath = match?.[1]?.trim();
  return steamPath !== void 0 && steamPath.length > 0 ? steamPath : null;
}
