import { join } from "node:path";
import { app } from "electron";
import log from "electron-log/main";

const DEFAULT_MAX_BYTES = 10 * 1024 * 1024;

export class ElectronLogFactory {
  constructor(opts) {
    const logDir = opts.logDir ?? app.getPath("logs");
    const fileName = opts.fileName ?? "main.log";
    log.transports.file.resolvePathFn = () => join(logDir, fileName);
    log.transports.file.maxSize = opts.maxBytes ?? DEFAULT_MAX_BYTES;
    log.transports.file.level = "debug";
    log.transports.file.format = "[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}] [{scope}] {text}";
    log.transports.console.level = opts.isDevelopment ? "debug" : "info";
    log.transports.console.format = "[{h}:{i}:{s}.{ms}] [{level}] [{scope}] {text}";
    log.transports.file.inspectOptions = { depth: 5 };
    Object.assign(log.transports.console, { inspectOptions: { depth: 5 } });
    log.initialize();
  }
  createLogger(scope) {
    return wrap(log.scope(scope), scope);
  }
}

function wrap(scoped, scope) {
  const dispatch = (level) => (msg, meta) => {
    if (meta === void 0) {
      scoped[level](msg);
    } else {
      scoped[level](msg, meta);
    }
  };
  return {
    debug: dispatch("debug"),
    info: dispatch("info"),
    warn: dispatch("warn"),
    error: dispatch("error"),
    child: (childScope) => {
      const nested = `${scope}/${childScope}`;
      return wrap(log.scope(nested), nested);
    }
  };
}
