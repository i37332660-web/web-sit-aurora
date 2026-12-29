import { isAbsolute, relative, resolve, sep } from "node:path";

export function resolveSafePath(rootDir, relativePath) {
  if (!isAbsolute(rootDir)) {
    return { ok: false, reason: "invalid-root" };
  }
  if (typeof relativePath !== "string" || relativePath.length === 0) {
    return { ok: false, reason: "empty" };
  }
  if (relativePath.includes("\0")) {
    return { ok: false, reason: "null-byte" };
  }
  if (isAbsolute(relativePath)) {
    return { ok: false, reason: "absolute-input" };
  }
  const resolved = resolve(rootDir, relativePath);
  const rel = relative(rootDir, resolved);
  if (rel.length === 0) {
    return { ok: false, reason: "escapes-root" };
  }
  if (rel.startsWith("..") || rel === ".." || isAbsolute(rel)) {
    return { ok: false, reason: "escapes-root" };
  }
  const rootWithSep = rootDir.endsWith(sep) ? rootDir : `${rootDir}${sep}`;
  if (!resolved.startsWith(rootWithSep)) {
    return { ok: false, reason: "escapes-root" };
  }
  return { ok: true, path: resolved };
}
