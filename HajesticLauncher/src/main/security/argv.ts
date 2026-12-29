const DEFAULT_MAX_ARG_LENGTH = 4096;

function validateArgv(args, opts = {}) {
  const maxLen = opts.maxArgLength ?? DEFAULT_MAX_ARG_LENGTH;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (typeof arg !== "string") {
      return { ok: false, index: i, reason: "not-string" };
    }
    if (arg.length === 0) {
      return { ok: false, index: i, reason: "empty" };
    }
    if (arg.length > maxLen) {
      return { ok: false, index: i, reason: "too-long" };
    }
    if (arg.includes("\0")) {
      return { ok: false, index: i, reason: "null-byte" };
    }
    if (arg.includes("\n") || arg.includes("\r")) {
      return { ok: false, index: i, reason: "newline" };
    }
  }
  return { ok: true };
}

class InvalidArgvError extends Error {
  name = "InvalidArgvError";
  index;
  reason;
  constructor(index, reason) {
    super(`Invalid argv element at index ${index.toString()}: ${reason}`);
    this.index = index;
    this.reason = reason;
  }
}

export function assertValidArgv(args, opts = {}) {
  const r = validateArgv(args, opts);
  if (!r.ok) {
    throw new InvalidArgvError(r.index, r.reason);
  }
}
