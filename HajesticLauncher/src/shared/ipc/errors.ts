export const IpcErrorCode = {
  Validation: "VALIDATION",
  Internal: "INTERNAL",
  NotFound: "NOT_FOUND",
  Unauthorized: "UNAUTHORIZED",
  InvalidResponse: "INVALID_RESPONSE"
};

export class IpcError extends Error {
  constructor(code, message, details) {
    super(message);
    this.code = code;
    this.details = details;
  }
  code;
  details;
  name = "IpcError";
}
