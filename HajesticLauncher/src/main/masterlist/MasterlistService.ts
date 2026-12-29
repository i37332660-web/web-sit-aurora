import { isErr, ok } from "../../shared/core/result";
import { toNewsProject } from "../news/mapping";
import { MASTERLIST_ENDPOINTS } from "./endpoints";

const POLL_INTERVAL_MS = 12e4;

export class MasterlistService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  snapshot = null;
  listeners = /* @__PURE__ */ new Set();
  pollTimer = null;
  inflight = null;
  running = false;
  getSnapshot() {
    return this.snapshot;
  }
  /**
   * Запустить поллинг. Идемпотентно — повторные вызовы при уже идущем
   * поллинге игнорируются. Зовётся из auth-обвязки, когда снапшот
   * AuthService переключается в `signed-in`.
   */
  start() {
    if (this.running) return;
    this.running = true;
    this.deps.logger.info("masterlist polling started");
    void this.refresh();
    this.pollTimer = setInterval(() => {
      if (this.deps.isWindowMinimized?.() === true) return;
      void this.refresh();
    }, POLL_INTERVAL_MS);
  }
  /** Остановить поллинг, оборвать запрос в полёте, сбросить кэш снапшота. */
  stop() {
    if (!this.running) return;
    this.running = false;
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
    if (this.inflight) {
      this.inflight.abort.abort();
      this.inflight = null;
    }
    this.snapshot = null;
    this.deps.logger.info("masterlist polling stopped");
  }
  /**
   * Принудительный фетч прямо сейчас. Возвращает снапшот или ошибку.
   * Безопасен при конкурентных вызовах — все получают один и тот же
   * in-flight Promise. Основной вызывающий — кнопка «обновить» на
   * домашней странице; таймер ходит этим же путём.
   */
  async refresh() {
    if (this.inflight) return this.inflight.promise;
    const project = this.deps.getCurrentProject() ?? "majestic";
    const abort = new AbortController();
    const promise = this.fetchOnce(project, abort.signal);
    this.inflight = { promise, abort };
    try {
      const result = await promise;
      if (abort.signal.aborted) return result;
      if (result.ok) {
        this.snapshot = result.value;
        this.broadcast(result.value);
      } else {
        this.deps.logger.warn("masterlist refresh failed", {
          code: result.error.code,
          status: result.error.status
        });
      }
      return result;
    } finally {
      if (this.inflight && this.inflight.promise === promise) {
        this.inflight = null;
      }
    }
  }
  /**
   * Сбросить кэш снапшота и перефетчить немедленно. Зовётся при смене
   * проекта ИЛИ региона — оба делают текущий снапшот протухшим (другой
   * набор серверов). Название нейтральное, потому что обслуживает оба
   * случая.
   */
  invalidate() {
    if (!this.running) return;
    this.snapshot = null;
    if (this.inflight) {
      this.inflight.abort.abort();
      this.inflight = null;
    }
    void this.refresh();
  }
  onSnapshot(cb) {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }
  async fetchOnce(project, signal) {
    const response = await this.deps.http.send({
      method: "GET",
      path: this.buildPath(project),
      signal
    });
    if (isErr(response)) return response;
    // Никогда не сужаем список до isTest-серверов — показываем всё, что
    // вернул бэк (обычные + тестовые сервера вместе).
    return ok(decodeSnapshot(response.value.result, false));
  }
  /**
   * `?project=X` плюс селектор региона. Плюс `isTest=true` — всегда,
   * НЕЗАВИСИМО от региона/канала: просим бэк отдать тестовые сервера
   * в списке тоже, не переключая при этом бэкенд/авторизацию (та
   * по-прежнему идёт через обычный prod-бэкенд, регион как есть).
   */
  buildPath(project) {
    const region = this.deps.getRegion();
    const regionParam = region === "test" ? "isTest=true" : `region=${region}&isTest=true`;
    return `${MASTERLIST_ENDPOINTS.servers}?project=${toNewsProject(project)}&${regionParam}`;
  }
  broadcast(snapshot) {
    for (const listener of this.listeners) {
      try {
        listener(snapshot);
      } catch (cause) {
        this.deps.logger.error("masterlist listener threw", { cause: messageOf(cause) });
      }
    }
  }
}

function decodeSnapshot(wire, isTestMode) {
  const all = wire.servers.map(decodeServer);
  const servers = isTestMode ? all.filter((s) => s.isTest) : all;
  const totalOnline = servers.reduce((sum, s) => sum + s.players, 0);
  return {
    servers,
    totalOnline,
    fetchedAt: Date.now()
  };
}

function decodeServer(wire) {
  const id = typeof wire.id === "number" ? String(wire.id) : wire.id;
  const players = (wire.players ?? 0) + (wire.queuedPlayers ?? 0);
  return {
    id,
    // `benefitId` ОБЯЗАН уходить в патчер как `serverId` дословно —
    // join-эндпоинт `api.majestic-files.net:443/join/<slug>`
    // аутентифицирует/маршрутизирует именно по этому токену. Фоллбек на
    // `id` спасает на легаси-ответах бэка, но продовые сервера поле
    // ставят всегда.
    benefitId: wire.benefitId ?? id,
    name: wire.name ?? id,
    ip: wire.ip ?? "",
    region: wire.region ?? "",
    country: wire.country ?? "",
    branch: wire.branch ?? "",
    players,
    status: decodeStatus(wire),
    isTest: wire.isTest ?? false,
    forBeginnersLauncher: wire.forBeginnersLauncher,
    // Дефолт — видимый: прячутся только сервера, которые бэк явно
    // пометил `showInLauncher: false` (например MCL). Для RO-серверов
    // всегда показываем — бэк держит их скрытыми до официального релиза.
    showInLauncher: wire.extras?.project === "ro" ? true : (wire.extras?.showInLauncher ?? true),
    seasonPassMultiplier: wire.extras?.advantages?.seasonPassMultiplier,
    project: wire.extras?.project
  };
}

function decodeStatus(wire) {
  if (wire.techWorks === true) return "tech-works";
  if (wire.status === false) return "offline";
  return "online";
}

function messageOf(cause) {
  if (cause instanceof Error) return cause.message;
  return String(cause);
}
