import { err, ok } from "../../shared/core/result";
import { causeMessage } from "../assets/assetCache";
import { abortedError, httpError, invalidResponseError, isRetryable, networkError, RETRYABLE_NETWORK_CODES, timeoutError } from "./errors";

const DEFAULT_TIMEOUT_MS = 8e3;

export class HttpClient {
  constructor(deps) {
    this.deps = deps;
    this.fetchImpl = deps.fetchImpl ?? globalThis.fetch.bind(globalThis);
  }
  deps;
  fetchImpl;
  async send(req) {
    const result = await this.sendWithFailover(req);
    if (req.bearer !== void 0 && !result.ok && (result.error.status === 401 || result.error.status === 403)) {
      this.deps.onUnauthorized?.();
    }
    return result;
  }
  async sendWithFailover(req) {
    const initialBase = await this.deps.resolver.getBase();
    const firstAttempt = await this.attempt(req, initialBase);
    if (firstAttempt.ok) return firstAttempt;
    if (!isRetryable(firstAttempt.error) || this.deps.resolver.isStagingMode()) {
      return firstAttempt;
    }
    const fallbacks = this.deps.resolver.fallbackOrder(initialBase);
    for (const fallbackBase of fallbacks) {
      this.deps.logger.warn("http failover", {
        from: initialBase,
        to: fallbackBase,
        path: req.path,
        cause: firstAttempt.error.code
      });
      const retry = await this.attempt(req, fallbackBase);
      if (retry.ok) {
        this.deps.resolver.markFailover(fallbackBase);
        return retry;
      }
      if (!isRetryable(retry.error)) return retry;
    }
    return firstAttempt;
  }
  async attempt(req, base) {
    const url = buildUrl(base, req.path);
    const timeoutMs = req.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const { signal, dispose } = combineSignals(req.signal, timeoutMs);
    const startedAt = Date.now();
    const headers = {
      // §13: прод-лаунчер шлёт этот UA на ВСЕХ api-запросах. Cloudflare/WAF
      // staging'а режет запросы без «своего» UA — наблюдали 403 на
      // POST /uploads/avatar (аватарка). undici honor'ит кастомный User-Agent.
      "User-Agent": "MajesticPublicAgent",
      Accept: "application/json",
      // По этому заголовку бэкенд локализует тексты ошибок (легаси-контракт
      // из axios-интерцептора старого лаунчера). Берём персистнутую локаль
      // юзера, чтобы нерусскоязычные игроки получали ошибки на своём языке;
      // фоллбек — 'ru'.
      selectedLanguage: this.deps.getSelectedLanguage?.() ?? "ru",
      ...req.headers
    };
    if (req.bearer) headers["Authorization"] = `Bearer ${req.bearer}`;
    const init = {
      method: req.method,
      headers,
      signal,
      redirect: "follow"
    };
    if (req.body instanceof FormData) {
      init.body = req.body;
    } else if (req.body !== void 0) {
      init.body = JSON.stringify(req.body);
      headers["Content-Type"] = "application/json";
    }
    const loggedHeaders = { ...headers };
    if (loggedHeaders["Authorization"] !== void 0) loggedHeaders["Authorization"] = "Bearer ***";
    this.deps.logger.debug("http →", { method: req.method, url, headers: loggedHeaders });
    try {
      const response = await this.fetchImpl(url, init);
      const elapsedMs = Date.now() - startedAt;
      const parsed = await parseJsonSafely(response);
      if (!response.ok) {
        this.deps.logger.warn("http ← non-2xx", {
          method: req.method,
          url,
          status: response.status,
          elapsedMs,
          // Тело ошибки бэкенда ПЛОСКОЙ строкой — видеть причину 4xx/5xx (объект
          // console-транспорт electron-log схлопывает в [Object]).
          body: typeof parsed.value === "string" ? parsed.value : JSON.stringify(parsed.value)
        });
        return err(httpError(response.status, parsed.value));
      }
      if (!parsed.ok) {
        this.deps.logger.warn("http ← unparseable", { method: req.method, url, elapsedMs });
        return err(invalidResponseError(parsed.error));
      }
      this.deps.logger.debug("http ← ok", {
        method: req.method,
        url,
        status: response.status,
        elapsedMs
      });
      return ok(parsed.value);
    } catch (raw) {
      const elapsedMs = Date.now() - startedAt;
      const apiErr = mapFetchError(raw, timeoutMs, req.signal);
      const logLevel = apiErr.code === "ABORTED" ? "debug" : "error";
      this.deps.logger[logLevel]("http ← failed", {
        method: req.method,
        url,
        elapsedMs,
        code: apiErr.code,
        cause: apiErr.cause
      });
      return err(apiErr);
    } finally {
      dispose();
    }
  }
}

async function parseJsonSafely(response) {
  if (response.status === 204 || response.headers.get("content-length") === "0") {
    return { ok: true, value: null, error: "" };
  }
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    try {
      const text = await response.text();
      return { ok: true, value: text, error: "" };
    } catch (cause) {
      return { ok: false, value: null, error: causeMessage(cause) };
    }
  }
  try {
    const parsed = await response.json();
    return { ok: true, value: parsed, error: "" };
  } catch (cause) {
    return { ok: false, value: null, error: causeMessage(cause) };
  }
}

function mapFetchError(raw, timeoutMs, externalSignal) {
  if (raw instanceof DOMException && raw.name === "AbortError") {
    if (externalSignal?.aborted) return abortedError();
    return timeoutError(timeoutMs);
  }
  const code = extractErrorCode(raw);
  if (code && RETRYABLE_NETWORK_CODES.has(code)) {
    return networkError(code);
  }
  return networkError(causeMessage(raw));
}

function extractErrorCode(raw) {
  if (raw && typeof raw === "object") {
    const obj = raw;
    if (typeof obj.code === "string") return obj.code;
    if (obj.cause && typeof obj.cause === "object") {
      const inner = obj.cause.code;
      if (typeof inner === "string") return inner;
    }
  }
  return void 0;
}

function buildUrl(base, path) {
  const cleanBase = base.replace(/\/+$/, "");
  const cleanPath = path.replace(/^\/+/, "");
  return `${cleanBase}/${cleanPath}`;
}

function combineSignals(external, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => {
    controller.abort(new DOMException("timeout", "AbortError"));
  }, timeoutMs);
  let externalListener = null;
  if (external) {
    if (external.aborted) {
      clearTimeout(timer);
      controller.abort(new DOMException("aborted", "AbortError"));
    } else {
      externalListener = () => {
        clearTimeout(timer);
        controller.abort(new DOMException("aborted", "AbortError"));
      };
      external.addEventListener("abort", externalListener, { once: true });
    }
  }
  const dispose = () => {
    clearTimeout(timer);
    if (external && externalListener) {
      external.removeEventListener("abort", externalListener);
    }
  };
  return { signal: controller.signal, dispose };
}
