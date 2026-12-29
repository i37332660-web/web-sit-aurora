export function networkError(cause) {
  return { code: "NETWORK", message: "Network unreachable", cause };
}

export function timeoutError(timeoutMs) {
  return { code: "TIMEOUT", message: `Request timed out after ${timeoutMs.toString()}ms` };
}

export function abortedError() {
  return { code: "ABORTED", message: "Request aborted by caller" };
}

export function invalidResponseError(cause) {
  return { code: "INVALID_RESPONSE", message: "Response body was not valid JSON", cause };
}

export function httpError(status, body) {
  return { code: "HTTP_ERROR", message: `HTTP ${status.toString()}`, status, body };
}

export const RETRYABLE_NETWORK_CODES = /* @__PURE__ */ new Set([
  "ERR_NETWORK",
  "ECONNABORTED",
  "ECONNRESET",
  "ECONNREFUSED",
  "ETIMEDOUT",
  "ENOTFOUND",
  "EAI_AGAIN",
  "ERR_CONNECTION_TIMED_OUT",
  "ERR_CONNECTION_REFUSED",
  "ERR_CONNECTION_RESET",
  "ERR_CONNECTION_CLOSED",
  "ERR_CONNECTION_ABORTED",
  "ERR_NAME_NOT_RESOLVED",
  "ERR_INTERNET_DISCONNECTED",
  "ERR_PROXY_CONNECTION_FAILED",
  "ERR_TUNNEL_CONNECTION_FAILED",
  "ERR_SOCKET_NOT_CONNECTED",
  "ERR_TIMED_OUT",
  "ERR_EMPTY_RESPONSE"
]);

export function isRetryable(err) {
  return err.code === "NETWORK" || err.code === "TIMEOUT";
}
