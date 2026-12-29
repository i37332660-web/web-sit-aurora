import { BrowserWindow, ipcMain } from "electron";
import { ZodError } from "zod";
import { IpcErrorCode } from "../../shared/ipc/errors";

function normalizeError(err) {
  if (err instanceof ZodError) {
    return {
      code: IpcErrorCode.Validation,
      message: "IPC payload validation failed",
      details: err.issues
    };
  }
  if (err instanceof Error) {
    const maybeCoded = err;
    const code = typeof maybeCoded.code === "string" ? maybeCoded.code : IpcErrorCode.Internal;
    const payload = { code, message: err.message };
    if (maybeCoded.details !== void 0) {
      return { ...payload, details: maybeCoded.details };
    }
    return payload;
  }
  return {
    code: IpcErrorCode.Internal,
    message: "Unknown error",
    details: err
  };
}

const REDACTED_FIELDS = /* @__PURE__ */ new Set([
  "password",
  "newpassword",
  "currentpassword",
  "token",
  "accesstoken",
  "access_token",
  "refreshtoken",
  "refresh_token",
  "secret",
  "apikey",
  "api_key",
  "authorization",
  "cookie",
  "code",
  "remembermekey"
]);

function redact(value) {
  if (value == null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(redact);
  const obj = value;
  const out = {};
  for (const key of Object.keys(obj)) {
    out[key] = REDACTED_FIELDS.has(key.toLowerCase()) ? "[redacted]" : redact(obj[key]);
  }
  return out;
}

const defaultLogger = {
  debug: (msg, data) => {
    console.debug(msg, data ?? "");
  },
  warn: (msg, data) => {
    console.warn(msg, data ?? "");
  },
  error: (msg, data) => {
    console.error(msg, data ?? "");
  }
};

export function registerInvoke(contract, handler, options = {}) {
  const logger = options.logger ?? defaultLogger;
  ipcMain.handle(contract.channel, async (event, raw) => {
    const start = performance.now();
    try {
      const parsedInput = contract.input.parse(raw);
      const out = await handler(parsedInput, event);
      const parsedOutput = contract.output.parse(out);
      logger.debug(`ipc ${contract.channel} ok in ${(performance.now() - start).toFixed(1)}ms`, {
        input: redact(parsedInput)
      });
      return { ok: true, value: parsedOutput };
    } catch (e) {
      const error = normalizeError(e);
      logger.warn(`ipc ${contract.channel} fail in ${(performance.now() - start).toFixed(1)}ms`, {
        input: redact(raw),
        // JSON-строкой, а не объектом: console-транспорт electron-log схлопывает
        // вложенность в `[Object]` (видели на error.details.apiError) и не уважает
        // inspectOptions. Строка показывает причину (apiError + тело) целиком.
        error: JSON.stringify(error)
      });
      return { ok: false, error };
    }
  });
}

export function emitEventToAll(contract, payload) {
  const validated = contract.payload.parse(payload);
  for (const win of BrowserWindow.getAllWindows()) {
    if (win.isDestroyed()) continue;
    win.webContents.send(contract.channel, validated);
  }
}
