import { resolve } from "node:path";
import { app } from "electron";
import { findDeepLinksInArgv, parseDeepLink, parseDeepLinkAction } from "./deepLink";

export class ProtocolHandler {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  queue = [];
  listeners = /* @__PURE__ */ new Set();
  /**
   * Регистрирует приложение default handler'ом для `<scheme>://`.
   * Идемпотентно; безопасно звать до или после `app.whenReady()`.
   *
   * На Windows в `electron-vite dev` `process.defaultApp` true и
   * `process.argv[1]` указывает на бандленный main entry — передаём его
   * явно, чтобы зарегистрированная команда была
   * "electron.exe <main.js> %1".
   */
  register() {
    const { scheme } = this.deps;
    const arg1 = process.argv[1];
    if (process.defaultApp && typeof arg1 === "string" && arg1.length > 0) {
      app.setAsDefaultProtocolClient(scheme, process.execPath, [resolve(arg1)]);
    } else {
      app.setAsDefaultProtocolClient(scheme);
    }
    this.deps.logger.info("protocol registered", { scheme });
  }
  /**
   * Сканирует argv на deep-link URL и ставит в очередь подходящие по
   * схеме. Зовётся один раз с начальным argv на bootstrap'е и заново на
   * каждый `second-instance` с его новым argv.
   */
  handleArgv(argv) {
    const raws = findDeepLinksInArgv(argv, this.deps.scheme);
    for (const raw of raws) {
      this.enqueue(raw);
    }
  }
  /** Подписка на deep-link события. Возвращает отписку. */
  onDeepLink(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  /**
   * Забрать и очистить накопленные события. Для кода, который
   * подписывается поздно и хочет догнать события, пришедшие до подписки.
   */
  drain() {
    const items = this.queue.splice(0);
    return items;
  }
  /** Сколько событий ещё не забрано через drain. */
  pendingCount() {
    return this.queue.length;
  }
  enqueue(raw) {
    const parsed = parseDeepLink(raw);
    if (!parsed) {
      this.deps.logger.warn("protocol: malformed deep link ignored", { raw });
      return;
    }
    if (parsed.scheme !== this.deps.scheme) {
      this.deps.logger.warn("protocol: scheme mismatch ignored", {
        expected: this.deps.scheme,
        received: parsed.scheme
      });
      return;
    }
    const action = parseDeepLinkAction(parsed);
    if (action.kind === "unknown") {
      this.deps.logger.warn("protocol: unknown or malformed action dropped", {
        host: action.host,
        pathname: action.pathname,
        raw
      });
      return;
    }
    const event = { action, raw };
    this.deps.logger.info("protocol: deep link accepted", {
      kind: action.kind,
      raw
    });
    this.queue.push(event);
    this.fanout(event, parsed);
  }
  fanout(event, parsed) {
    for (const listener of this.listeners) {
      try {
        listener(event);
      } catch (err) {
        this.deps.logger.error("protocol: deep-link listener threw", {
          host: parsed.host,
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
}
