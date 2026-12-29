import { createRequire } from "node:module";

const requireFromHere = createRequire(import.meta.url);

let cachedNative = null;

export function loadNative() {
  if (cachedNative !== null) return cachedNative;
  cachedNative = requireFromHere("majestic-patcher");
  return cachedNative;
}
