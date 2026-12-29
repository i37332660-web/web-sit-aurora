const PING_ATTEMPTS = 4;

const PING_TIMEOUT_MS = 2500;

export function hostingAuthPing(hostIp, logger) {
  if (hostIp.length === 0) return;
  const url = `http://${hostIp}:825`;
  void (async () => {
    for (let i = 0; i < PING_ATTEMPTS; i++) {
      const controller = new AbortController();
      const timer = setTimeout(() => {
        controller.abort();
      }, PING_TIMEOUT_MS);
      timer.unref();
      try {
        await fetch(url, { signal: controller.signal });
        logger.debug("hostingAuthPing: ok", { attempt: i + 1, url });
      } catch (err) {
        logger.debug("hostingAuthPing: failed", {
          attempt: i + 1,
          url,
          error: err instanceof Error ? err.message : String(err)
        });
      } finally {
        clearTimeout(timer);
      }
    }
  })();
}
