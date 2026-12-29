export const BRIDGE_ERROR_PREFIX = "__IPC_ERR__:";

export function decodeBridgeError(raw) {
  if (!(raw instanceof Error)) return null;
  const msg = raw.message;
  if (typeof msg !== "string" || !msg.startsWith(BRIDGE_ERROR_PREFIX)) return null;
  try {
    const parsed = JSON.parse(msg.slice(BRIDGE_ERROR_PREFIX.length));
    if (parsed !== null && typeof parsed === "object") {
      const obj = parsed;
      if (typeof obj.code === "string" && typeof obj.message === "string") {
        return {
          code: obj.code,
          message: obj.message,
          ...obj.details !== void 0 ? { details: obj.details } : {}
        };
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function toApiError(raw) {
  const decoded = decodeBridgeError(raw);
  if (decoded) {
    const apiError = decoded.details?.apiError;
    if (apiError) return apiError;
    return { code: "HTTP_ERROR", message: decoded.message };
  }
  return {
    code: "NETWORK",
    message: raw instanceof Error ? raw.message : String(raw)
  };
}
