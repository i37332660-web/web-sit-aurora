import * as Sentry from "@sentry/electron/main";

export class SentryCrashReporter {
  constructor(deps) {
    this.deps = deps;
    Sentry.init({
      dsn: deps.dsn,
      environment: deps.channel,
      release: deps.release,
      sampleRate: deps.sampleRate ?? 1,
      // Performance monitoring Sentry не используем (пока). Явный 0
      // выключает оверхед транзакционной инструментации.
      tracesSampleRate: 0,
      // PII выключен по умолчанию — username/email попали бы в Sentry,
      // только если бы мы явно звали `setUser`, чего не делаем. Держим
      // `false`, пока продукт не скажет иначе.
      sendDefaultPii: false
      // Session tracking в текущем @sentry/electron включён по умолчанию;
      // в старых SDK был `autoSessionTracking: true`, но опцию выпилили —
      // полагаемся на дефолт. Гейм-сайд minidump'ы едут через CrashService
      // отдельным путём, так что двойного репортинга нет.
    });
    deps.logger.info("SentryCrashReporter initialised", {
      channel: deps.channel,
      release: deps.release
    });
  }
  deps;
  flushed = false;
  capture(error, context) {
    Sentry.withScope((scope) => {
      if (context?.tags) {
        for (const [key, value] of Object.entries(context.tags)) {
          scope.setTag(key, value);
        }
      }
      if (context?.extra) {
        for (const [key, value] of Object.entries(context.extra)) {
          scope.setExtra(key, value);
        }
      }
      if (error instanceof Error) {
        Sentry.captureException(error);
      } else {
        Sentry.captureMessage(typeof error === "string" ? error : safeJson(error), "error");
      }
    });
    this.deps.logger.error("crash captured (sentry)", {
      error: error instanceof Error ? error.message : safeJson(error),
      tags: context?.tags
    });
  }
  async flush(timeoutMs = 2e3) {
    if (this.flushed) return;
    this.flushed = true;
    try {
      const ok = await Sentry.flush(timeoutMs);
      if (!ok) {
        this.deps.logger.warn("sentry flush timed out; some events may be lost", {
          timeoutMs
        });
      }
    } catch (err) {
      this.deps.logger.warn("sentry flush threw", {
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }
}

function safeJson(value) {
  try {
    return JSON.stringify(value);
  } catch {
    return "[unserialisable value]";
  }
}
