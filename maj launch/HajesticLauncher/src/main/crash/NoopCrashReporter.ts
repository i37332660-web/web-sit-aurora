export class NoopCrashReporter {
  constructor(logger) {
    this.logger = logger;
  }
  logger;
  capture(error, context) {
    this.logger.error("crash captured (noop reporter)", {
      error: serializeError(error),
      tags: context?.tags,
      extra: context?.extra
    });
  }
  flush(_timeoutMs = 2e3) {
    return Promise.resolve();
  }
}

function serializeError(err) {
  if (err instanceof Error) {
    return { name: err.name, message: err.message, stack: err.stack };
  }
  return { message: typeof err === "string" ? err : JSON.stringify(err) };
}
