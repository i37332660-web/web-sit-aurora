export const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js";

export const SMARTCAPTCHA_SRC = "https://smartcaptcha.yandexcloud.net/captcha.js";

export const SCRIPT_TIMEOUT_MS = 15e3;

export const MAX_LOAD_ATTEMPTS = 2;

export const RETRY_DELAY_MS = 500;

export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function injectScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.defer = true;
    script.addEventListener("load", () => {
      resolve();
    });
    script.addEventListener("error", () => {
      script.remove();
      reject(new Error(`captcha script failed to load: ${src}`));
    });
    document.head.appendChild(script);
  });
}

export function injectWithTimeout(src) {
  return Promise.race([
    injectScript(src),
    delay(SCRIPT_TIMEOUT_MS).then(() => {
      throw new Error(`captcha script timeout after ${String(SCRIPT_TIMEOUT_MS)}ms: ${src}`);
    })
  ]);
}

export const scriptCache = /* @__PURE__ */ new Map();

export function loadScript(src) {
  const cached = scriptCache.get(src);
  if (cached) return cached;
  const promise = (async () => {
    let lastError;
    for (let attempt = 1; attempt <= MAX_LOAD_ATTEMPTS; attempt++) {
      try {
        await injectWithTimeout(src);
        return;
      } catch (err) {
        lastError = err;
        if (attempt < MAX_LOAD_ATTEMPTS) await delay(RETRY_DELAY_MS);
      }
    }
    throw lastError instanceof Error ? lastError : new Error(String(lastError));
  })().catch((err) => {
    scriptCache.delete(src);
    throw err;
  });
  scriptCache.set(src, promise);
  return promise;
}
