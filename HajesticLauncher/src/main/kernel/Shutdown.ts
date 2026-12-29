import { app } from "electron";

const HARD_TIMEOUT_MS = 1e4;

export class Shutdown {
  constructor(logger) {
    this.logger = logger;
  }
  logger;
  tasks = [];
  installed = false;
  shuttingDown = false;
  runPromise = null;
  /** Зарегистрировать cleanup-таску. При shutdown'е таски идут в LIFO-порядке. */
  register(task) {
    if (this.shuttingDown) {
      this.logger.warn("Shutdown.register called during shutdown — task ignored");
      return;
    }
    this.tasks.push(task);
  }
  /**
   * Подписаться на OS-сигналы и `before-quit` от Electron. Идемпотентно —
   * повторный вызов ничего не делает.
   */
  install() {
    if (this.installed) return;
    this.installed = true;
    const onSignal = (reason) => () => {
      void this.run(reason);
    };
    process.once("SIGINT", onSignal("SIGINT"));
    process.once("SIGTERM", onSignal("SIGTERM"));
    process.once("SIGBREAK", onSignal("SIGBREAK"));
    process.once("SIGHUP", onSignal("SIGHUP"));
    app.on("before-quit", (event) => {
      if (this.runPromise) {
        event.preventDefault();
        return;
      }
      event.preventDefault();
      void this.run("before-quit");
    });
  }
  /** Явный запрос на shutdown из кода (например, window-all-closed). */
  requestShutdown() {
    return this.run("requested");
  }
  run(reason) {
    if (this.runPromise) return this.runPromise;
    this.shuttingDown = true;
    this.runPromise = Promise.resolve().then(() => this.executeTasks(reason));
    return this.runPromise;
  }
  async executeTasks(reason) {
    this.logger.info("shutdown initiated", { reason, tasks: this.tasks.length });
    const hardTimer = setTimeout(() => {
      this.logger.error("shutdown hard timeout reached; forcing exit", { reason });
      app.exit(2);
    }, HARD_TIMEOUT_MS);
    hardTimer.unref();
    const reversed = [...this.tasks].reverse();
    for (const task of reversed) {
      try {
        await Promise.resolve(task());
      } catch (err) {
        this.logger.error("cleanup task threw", { error: serializeError(err) });
      }
    }
    clearTimeout(hardTimer);
    this.logger.info("shutdown complete", { reason });
    app.exit(0);
  }
}

function serializeError(err) {
  if (err instanceof Error) return { name: err.name, message: err.message, stack: err.stack };
  return { message: typeof err === "string" ? err : JSON.stringify(err) };
}
