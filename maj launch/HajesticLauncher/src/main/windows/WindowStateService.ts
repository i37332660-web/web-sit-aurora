import { screen } from "electron";
import { z } from "zod";
import { clampToMinSize, isOnSomeDisplay } from "./bounds";

const PERSISTED_ROLES = /* @__PURE__ */ new Set(["main", "auth"]);

const PERSIST_DEBOUNCE_MS = 400;

const SavedWindowStateSchema = z.object({
  x: z.number().int().optional(),
  y: z.number().int().optional(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  maximized: z.boolean()
});

export class WindowStateService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  /** Per-role дебаунс-таймеры, чтобы активный resize не писал на каждый пиксель. */
  timers = /* @__PURE__ */ new Map();
  /**
   * Мерджит сохранённую геометрию `role` в `spec`. Возвращает НОВЫЙ
   * объект опций — спеку вызывающего не мутирует. Заодно сообщает, надо
   * ли максимизировать окно после создания (вызывающий делает это после
   * конструктора — maximize() метод, а не опция конструктора).
   */
  applyTo(role, spec) {
    if (!PERSISTED_ROLES.has(role)) return { spec, maximize: false };
    const saved = this.read(role);
    if (saved === null) return { spec, maximize: false };
    const { width, height } = clampToMinSize(
      { width: saved.width, height: saved.height },
      { minWidth: spec.minWidth, minHeight: spec.minHeight }
    );
    const merged = { ...spec, width, height };
    if (saved.x !== void 0 && saved.y !== void 0) {
      const candidate = { x: saved.x, y: saved.y, width, height };
      const displays = screen.getAllDisplays().map((d) => d.workArea);
      if (isOnSomeDisplay(candidate, displays)) {
        merged.x = saved.x;
        merged.y = saved.y;
      } else {
        this.deps.logger.debug("windowState: saved position off-screen, centering", { role });
      }
    }
    return { spec: merged, maximize: saved.maximized };
  }
  /**
   * Вешает persistence-слушатели на живое окно. No-op для неперсистимых
   * ролей. Безопасно звать один раз на инстанс окна сразу после
   * `new BrowserWindow`.
   */
  track(role, win) {
    if (!PERSISTED_ROLES.has(role)) return;
    const persist = () => {
      this.schedulePersist(role, win);
    };
    win.on("resize", persist);
    win.on("move", persist);
    win.on("maximize", persist);
    win.on("unmaximize", persist);
    win.on("close", () => {
      this.clearTimer(role);
      this.persistNow(role, win);
    });
  }
  read(role) {
    const raw = this.deps.prefs.get(this.key(role), null);
    if (raw === null) return null;
    const parsed = SavedWindowStateSchema.safeParse(raw);
    if (!parsed.success) {
      this.deps.logger.warn("windowState: saved state malformed, ignoring", { role });
      return null;
    }
    return parsed.data;
  }
  schedulePersist(role, win) {
    this.clearTimer(role);
    const timer = setTimeout(() => {
      this.timers.delete(role);
      this.persistNow(role, win);
    }, PERSIST_DEBOUNCE_MS);
    timer.unref();
    this.timers.set(role, timer);
  }
  persistNow(role, win) {
    if (win.isDestroyed()) return;
    const maximized = win.isMaximized();
    const normal = win.getNormalBounds();
    let width;
    let height;
    if (maximized) {
      const prev = this.read(role);
      width = prev?.width ?? normal.width;
      height = prev?.height ?? normal.height;
    } else {
      const content = win.getContentBounds();
      width = content.width;
      height = content.height;
    }
    const state = {
      x: normal.x,
      y: normal.y,
      width,
      height,
      maximized
    };
    this.deps.prefs.set(this.key(role), state);
  }
  clearTimer(role) {
    const existing = this.timers.get(role);
    if (existing) {
      clearTimeout(existing);
      this.timers.delete(role);
    }
  }
  key(role) {
    return `windowState.v2.${role}`;
  }
}
