/**
 * `contextBridge` cannot carry a structured error across the boundary — only a
 * plain `Error` survives. So the preload encodes the IPC error payload into the
 * message behind a marker prefix and the renderer decodes it back into a typed
 * error. Both sides share the marker from here.
 */
export const BRIDGE_ERROR_PREFIX = "__IPC_ERR__:";

export function makeBridgeError(code, message, details) {
  const payload = JSON.stringify({ code, message, details });
  return new Error(`${BRIDGE_ERROR_PREFIX}${payload}`);
}
