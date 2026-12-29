import Store from "electron-store";

export class ElectronStoreAdapter {
  store;
  logger;
  constructor(opts) {
    this.store = new Store({ name: opts.name, clearInvalidConfig: true });
    this.logger = opts.logger;
  }
  /** Абсолютный путь к JSON-файлу стора — пригодится в диагностике/логах. */
  get path() {
    return this.store.path;
  }
  /* eslint-disable @typescript-eslint/no-unnecessary-type-parameters */
  get(key, defaultValue) {
    return this.store.get(key, defaultValue);
  }
  set(key, value) {
    try {
      this.store.set(key, value);
    } catch (err) {
      this.fail("set", key, err);
    }
  }
  /* eslint-enable @typescript-eslint/no-unnecessary-type-parameters */
  delete(key) {
    try {
      this.store.delete(key);
    } catch (err) {
      this.fail("delete", key, err);
    }
  }
  has(key) {
    return this.store.has(key);
  }
  /** Логируем неудавшуюся запись с полным контекстом и re-throw — кто
   * умеет обработать, обработает (большинство нет, но лог гарантирует,
   * что ошибка больше никогда не потеряется молча). */
  fail(op, key, err) {
    const error = err instanceof Error ? err : new Error(String(err));
    this.logger?.error("prefs write failed", {
      op,
      key,
      path: this.store.path,
      code: error.code,
      error: error.message
    });
    throw error;
  }
}
