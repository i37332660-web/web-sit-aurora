/** Envelope guard for the `Result` shape every IPC handler replies with. */
export function isIpcResult(x) {
  if (typeof x !== "object" || x === null) return false;
  const okFlag = x.ok;
  if (typeof okFlag !== "boolean") return false;
  if (okFlag) return "value" in x;
  return "error" in x;
}
