import { mkdir, rm, stat } from "node:fs/promises";
import { join } from "node:path";
import { multiplayerRoot } from "../backup/BackupService";
import { resolveSafePath } from "../security/resolveSafePath";
import { conflictingInstalledIds } from "./conflicts";
import { buildDownloadManifest, collectInstallTargets, decodeCatalog, decodeCategories, decodeManifest, decodeModsState, isInstalledModShape, manifestKeysAreConsistent, reconcileInstalled } from "./decode";
import { writeModsBin } from "./modsBin";

export const MODS_FOLDER = "mods";

export const MODS_RESOURCES_FOLDER = "resources";

export const MODS_GRAPHICS_FOLDER = "graphics";

export class ModsService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  catalog = null;
  categories = null;
  installed = [];
  /** Пер-модовые реакции юзера (лайки). Пусто до первого `refreshState`. */
  userState = [];
  /** Id модов, чья установка/удаление в полёте — второй вызов отбивается. */
  inFlight = /* @__PURE__ */ new Set();
  progressListeners = /* @__PURE__ */ new Set();
  installedListeners = /* @__PURE__ */ new Set();
  catalogInvalidatedListeners = /* @__PURE__ */ new Set();
  /**
   * Очередь сериализации persist'ов. Конкурентные операции по РАЗНЫМ
   * модам легальны (юзер ставит A, авто-апдейт крутит B) — без очереди их
   * persist'ы гоняли бы два reg.exe и две записи mods.bin наперегонки: в
   * реестре побеждал бы тот, кто ЗАВЕРШИЛСЯ последним (не тот, кто позже
   * стартовал), а конкурентный writeFile мог порвать mods.bin. Очередь
   * гарантирует: записи не пересекаются, и каждая уносит состояние на
   * момент своего исполнения — т.е. самое свежее.
   */
  persistChain = Promise.resolve();
  /**
   * Предикат «идёт ли запуск игры». Подвязывается пост-конструкцией в
   * `composition.ts` (`attachGameBusyCheck`), потому что GameService
   * собирается ПОСЛЕ ModsService — сеттер избавляет от циклической
   * зависимости.
   */
  gameBusyCheck = null;
  /**
   * Инъекция game-busy предиката. Зовётся один раз на composition-этапе;
   * даёт `install`/`uninstall` отказывать посреди запуска игры (старый
   * лаунчер так же блокировал мод-операции во время запуска).
   */
  attachGameBusyCheck(fn) {
    this.gameBusyCheck = fn;
  }
  /**
   * Грузит состояние установленных модов из общего реестра
   * (`installedModsList`), чтобы дальнейшие `listInstalled()` / install /
   * uninstall работали синхронно по памяти. Async, потому что чтение
   * реестра шеллится в `reg.exe`; await'ится один раз на bootstrap'е до
   * открытия окон.
   *
   * Читает то, что записал прод-лаунчер (и наоборот) — так мод,
   * поставленный в другом лаунчере, появляется у нас. Битые записи
   * выбрасываются (зеркалит продовый `filter(mod => mod && mod.id)`, но
   * мы валидируем форму целиком — нам нужны все поля).
   *
   * Каталог здесь НЕ фетчится — это работа renderer'а через
   * `listCatalog()` при маунте ModsPage. Меньше пингов на старте.
   */
  async init() {
    await this.loadInstalledFromRegistry();
  }
  /**
   * Перечитать состояние из реестра по требованию. IPC `listInstalled`
   * зовёт это, чтобы renderer видел ВНЕШНИЕ изменения — например мод,
   * (у)становленный в прод-лаунчере, который пишет тот же machine-global
   * `installedModsList`, — без перезапуска приложения. Эмитит
   * `onInstalledChange`, чтобы живые подписчики обновились.
   *
   * Пропускается, пока install/uninstall в полёте, чтобы устаревшее
   * чтение не затёрло состояние посреди операции; финал опубликует её
   * собственный persist + emit.
   */
  async refreshInstalled() {
    if (this.inFlight.size === 0) {
      await this.loadInstalledFromRegistry();
      this.emitInstalledChange();
    }
    return this.installed;
  }
  /** Чтение + парс `installedModsList` (REG_SZ JSON) в `this.installed`. */
  async loadInstalledFromRegistry() {
    const raw = await this.deps.registry.read();
    if (raw === null) {
      this.installed = [];
      return;
    }
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      this.deps.logger.warn("mods: installedModsList is not valid JSON, resetting", {
        error: err instanceof Error ? err.message : String(err)
      });
      this.installed = [];
      return;
    }
    if (!Array.isArray(parsed)) {
      this.deps.logger.warn("mods: installedModsList is not an array, resetting");
      this.installed = [];
      return;
    }
    this.installed = parsed.filter(isInstalledModShape).map((m) => ({
      id: m.id,
      filename: m.filename,
      hash: m.hash,
      size: m.size,
      version: m.version
    }));
    this.deps.logger.info("mods: loaded installed state from registry", {
      count: this.installed.length
    });
  }
  listCatalog() {
    return this.catalog;
  }
  listInstalled() {
    return this.installed;
  }
  /**
   * Отменить закачку текущей установки. `downloads.cancel()` гасит
   * текущий ран целиком — это ок: renderer зовёт нас только пока ЕГО
   * установка в полёте (useModsStore.cancelInstall проверяет
   * `installing !== null`), а единственный ран сервиса в этот момент —
   * наш. `handle.completion` активной установки тогда резолвится
   * 'cancelled' → она вернёт `download-failed`, не записав состояние, а
   * DownloadService приберёт частичные файлы. Когда ничего не качается —
   * no-op.
   *
   * Оговорка: «ран — наш» верно не на 100%. Есть миллисекундное окно,
   * когда Play уже вытеснил установку (game-ран занял слот), а
   * `installing` в renderer ещё не обнулился (install-промис в полёте) —
   * клик «отменить» в этом окне абортнёт игровую закачку. Это
   * доброкачественно: юзер сам явно жмёт отмену, запуск чисто завершается
   * 'cancelled', `.dl.tmp` резюмируются, ретрай работает. Кодом не
   * закрываем — пришлось бы тащить пер-рановый токен отмены через IPC
   * ради окна в ~мс.
   */
  async cancel() {
    await this.deps.downloads.cancel();
  }
  /**
   * Фетч + декод каталога (`GET /launcher/mods`). Кэшируется В ПАМЯТИ до
   * следующего `refreshCatalog` или перезапуска. Источник — ТОЛЬКО живой
   * ответ API: на сетевом сбое / битом payload'е возвращаем `null` (renderer
   * показывает пустой каталог + плашку), не трогая прежний in-memory список.
   * Дискового офлайн-кэша нет осознанно — stale-список подсовывал моды,
   * которых уже нет на API/CDN, и юзер ловил 404 при скачивании. Показываем
   * правду: ровно то, что отдал бэкенд.
   */
  async refreshCatalog() {
    const raw = await this.deps.api.fetchCatalog();
    if (raw === null) {
      this.deps.logger.warn("mods: catalog fetch failed (all hosts)");
      return null;
    }
    const decoded = decodeCatalog(raw);
    if (decoded === null) {
      this.deps.logger.warn("mods: catalog decode failed");
      return null;
    }
    this.catalog = decoded;
    this.deps.logger.info("mods: catalog refreshed", { count: decoded.length });
    return decoded;
  }
  listCategories() {
    return this.categories;
  }
  /**
   * Фетч + декод `GET /launcher/mods/categories`. Источник — только живой API
   * (как у `refreshCatalog`): на провале возвращаем `null`, и renderer
   * группирует по сырой строке `mod.category`. Офлайн-кэша нет.
   */
  async refreshCategories() {
    const raw = await this.deps.api.fetchCategories();
    if (raw === null) {
      this.deps.logger.warn("mods: categories fetch failed (all hosts)");
      return null;
    }
    const decoded = decodeCategories(raw);
    if (decoded === null) {
      this.deps.logger.warn("mods: categories decode failed");
      return null;
    }
    this.categories = decoded;
    this.deps.logger.info("mods: categories refreshed", { count: decoded.length });
    return decoded;
  }
  listState() {
    return this.userState;
  }
  /**
   * Перечитать пер-модовые реакции юзера для всех top-level id каталога
   * (ориг шлёт тот же набор id). Неудачный фетч (офлайн, 401 на обоих
   * хостах, мусорный payload) возвращает ТЕКУЩИЙ кэш, не стирая его —
   * 2-минутный поллер не должен сносить лайки на сетевом флапе. При
   * пустом кэше это «тихо без лайков» — намеренная деградация.
   */
  async refreshState() {
    const ids = (this.catalog ?? []).map((m) => m.id);
    if (ids.length === 0) return this.userState;
    const raw = await this.deps.api.fetchState(ids);
    if (raw === null) return this.userState;
    const decoded = decodeModsState(raw);
    if (decoded === null) {
      this.deps.logger.warn("mods: state decode failed");
      return this.userState;
    }
    this.userState = [...decoded];
    return this.userState;
  }
  /**
   * Поставить или снять реакцию. Если бэкенд принял — локальный кэш
   * оптимистично апсертится (ориг mods.js:717-722) и возвращается новый
   * снапшот; на отказе уходит неизменённое состояние, чтобы renderer мог
   * откатить свой оптимистичный UI.
   */
  async setReaction(modId, reaction) {
    const accepted = await this.deps.api.putReaction(modId, reaction);
    if (!accepted) {
      return { ok: false, state: this.userState };
    }
    const idx = this.userState.findIndex((s) => s.modId === modId);
    const existing = idx >= 0 ? this.userState[idx] : void 0;
    if (existing !== void 0) {
      this.userState[idx] = { ...existing, reaction };
    } else {
      this.userState.push({ modId, reaction, everInstalled: false });
    }
    return { ok: true, state: this.userState };
  }
  /**
   * Сбросить кэш каталога + категорий + user-state, чтобы следующий фетч
   * renderer'а утянул списки актуального бэкенда. Зовётся из IPC-handler-слоя
   * на смене проекта И региона (другой регион = другой API: prod/staging) —
   * кросс-сервисная координация живёт там, не в сервисе. Сам НЕ перефетчивает:
   * единственный фетчер — renderer (он слушает `onCatalogInvalidated`).
   */
  invalidate() {
    this.catalog = null;
    this.categories = null;
    this.userState = [];
    this.deps.logger.info("mods: catalog/categories invalidated");
    this.emitCatalogInvalidated();
  }
  async install(modId) {
    void this.deps.api.track(modId, "install/click");
    if (this.gameBusyCheck?.() === true) {
      return { ok: false, modId, reason: "game-running", message: "game launch in progress" };
    }
    if (await this.deps.isGameProcessAlive()) {
      return { ok: false, modId, reason: "game-running", message: "game process is alive" };
    }
    if (this.inFlight.has(modId)) {
      return { ok: false, modId, reason: "fs-error", message: "install already in flight" };
    }
    this.inFlight.add(modId);
    try {
      return await this.runInstall(modId);
    } finally {
      this.inFlight.delete(modId);
    }
  }
  async uninstall(modId) {
    void this.deps.api.track(modId, "uninstall/click");
    if (this.gameBusyCheck?.() === true) {
      return { ok: false, modId, reason: "game-running", message: "game launch in progress" };
    }
    if (await this.deps.isGameProcessAlive()) {
      return { ok: false, modId, reason: "game-running", message: "game process is alive" };
    }
    if (this.inFlight.has(modId)) {
      return { ok: false, modId, message: "uninstall already in flight" };
    }
    this.inFlight.add(modId);
    try {
      const result = await this.runUninstall(modId);
      if (result.ok) void this.deps.api.track(modId, "uninstall/success");
      return result;
    } finally {
      this.inFlight.delete(modId);
    }
  }
  /**
   * Проверить + обновить все установленные моды. Рассчитан на запуск из
   * `GameService.preflight` — должен быть дешёвым (каталог из кэша, когда
   * есть) и отказоустойчивым (несработавший апдейт одного мода не
   * блокирует запуск).
   */
  async checkAndUpdate() {
    if (this.installed.length === 0) {
      return { updated: [], removed: [], failed: [] };
    }
    if (this.catalog === null) {
      const refreshed = await this.refreshCatalog();
      if (refreshed === null) {
        this.deps.logger.warn("mods: auto-update skipped — catalog unavailable");
        return { updated: [], removed: [], failed: [] };
      }
    }
    const installableIds = collectInstallTargets(this.catalog ?? []);
    const updated = [];
    const removed = [];
    const failed = [];
    const markFailed = (id, reason, message) => {
      failed.push({ id, reason });
      this.deps.logger.warn("mods: auto-update entry failed", {
        modId: id,
        reason,
        ...message === void 0 ? {} : { message }
      });
    };
    for (const installed of [...this.installed]) {
      if (this.inFlight.has(installed.id)) {
        this.deps.logger.info("mods: auto-update skipped, op in flight", { modId: installed.id });
        continue;
      }
      this.inFlight.add(installed.id);
      try {
        if (!installableIds.has(installed.id)) {
          const res = await this.runUninstall(installed.id);
          if (res.ok) {
            removed.push(installed.id);
          } else {
            markFailed(installed.id, res.reason ?? "uninstall-failed", res.message);
          }
          continue;
        }
        try {
          const manifest = await this.fetchModManifest(installed.id);
          if (manifest === null) {
            continue;
          }
          if (manifest.version === installed.version) continue;
          const result = await this.runInstall(installed.id);
          if (result.ok) {
            updated.push(installed.id);
          } else {
            markFailed(installed.id, result.reason ?? "unknown", result.message);
          }
        } catch (err) {
          markFailed(installed.id, err instanceof Error ? err.message : String(err));
        }
      } finally {
        this.inFlight.delete(installed.id);
      }
    }
    if (updated.length > 0 || removed.length > 0 || failed.length > 0) {
      this.deps.logger.info("mods: auto-update finished", { updated, removed, failed });
    }
    return { updated, removed, failed };
  }
  onProgress(cb) {
    this.progressListeners.add(cb);
    return () => this.progressListeners.delete(cb);
  }
  onInstalledChange(cb) {
    this.installedListeners.add(cb);
    return () => this.installedListeners.delete(cb);
  }
  onCatalogInvalidated(cb) {
    this.catalogInvalidatedListeners.add(cb);
    return () => this.catalogInvalidatedListeners.delete(cb);
  }
  /**
   * Сверить персистентное состояние с диском и выкинуть записи, чьи
   * файлы исчезли (юзер почистил папку resources). Async — зовётся
   * fire-and-forget из `AppKernel.bootstrap` после `init()`, чтобы не
   * тормозить boot-путь.
   */
  async reconcile() {
    if (this.installed.length === 0) return;
    const resourcesRoot = this.resolveResourcesRoot();
    const present = /* @__PURE__ */ new Set();
    await Promise.all(
      this.installed.map(async (mod) => {
        const resolved = resolveSafePath(resourcesRoot, mod.filename);
        if (!resolved.ok) return;
        try {
          const stats = await stat(resolved.path);
          if (stats.isFile()) present.add(mod.filename);
        } catch {
        }
      })
    );
    const { kept, dropped } = reconcileInstalled(
      this.installed,
      (filename) => present.has(filename)
    );
    if (dropped.length === 0) return;
    this.installed = kept;
    await this.persistInstalled();
    this.emitInstalledChange();
    this.deps.logger.info("mods: reconciled installed state", { dropped });
  }
  async runInstall(modId) {
    if (this.catalog === null) {
      const refreshed = await this.refreshCatalog();
      if (refreshed === null) {
        return { ok: false, modId, reason: "catalog-missing", message: "catalog not available" };
      }
    }
    const targets = collectInstallTargets(this.catalog ?? []);
    const applicableUnsupported = targets.get(modId);
    if (applicableUnsupported === void 0) {
      return { ok: false, modId, reason: "unknown-mod", message: `${modId} not installable` };
    }
    if (!this.installed.some((m) => m.id === modId)) {
      const conflicts = conflictingInstalledIds(
        this.catalog ?? [],
        applicableUnsupported,
        new Set(this.installed.map((m) => m.id))
      );
      if (conflicts.length > 0) {
        return {
          ok: false,
          modId,
          reason: "conflict",
          message: `conflicts with installed: ${conflicts.join(", ")}`
        };
      }
    }
    const manifest = await this.fetchModManifest(modId);
    if (manifest === null) {
      return { ok: false, modId, reason: "manifest-error", message: "info.json fetch failed" };
    }
    const resourcesRoot = this.resolveResourcesRoot();
    const downloadManifest = buildDownloadManifest(
      manifest.version,
      manifest.sizeList,
      manifest.hashList,
      this.deps.api.fileBaseUrl(modId)
    );
    const totalBytes = downloadManifest.files.reduce((acc, f) => acc + f.size, 0);
    const headers = await this.deps.api.buildHeaders();
    const handle = await this.deps.downloads.start({
      manifest: downloadManifest,
      destRoot: resourcesRoot,
      headers
    });
    const unsubscribeProgress = this.deps.downloads.onProgress((progress) => {
      this.emitProgress({
        modId,
        bytesDownloaded: progress.bytesDownloaded,
        bytesTotal: totalBytes,
        fraction: totalBytes > 0 ? progress.bytesDownloaded / totalBytes : 0
      });
    });
    let completion;
    try {
      completion = await handle.completion;
    } finally {
      unsubscribeProgress();
    }
    if (!completion.ok) {
      this.deps.logger.warn("mods: install download failed", {
        modId,
        reason: completion.reason,
        message: completion.message
      });
      return {
        ok: false,
        modId,
        // disk-space сохраняет идентичность — тост должен сказать
        // «освободите место», а не «проверьте соединение».
        reason: completion.reason === "disk-space" ? "disk-space" : "download-failed",
        message: completion.message
      };
    }
    const filename = Object.keys(manifest.sizeList)[0];
    if (filename === void 0) {
      return { ok: false, modId, reason: "manifest-error", message: "manifest has no files" };
    }
    this.upsertInstalled({
      id: modId,
      filename,
      hash: (manifest.hashList[filename] ?? "").toLowerCase(),
      size: manifest.sizeList[filename] ?? 0,
      version: manifest.version
    });
    await this.persistInstalled();
    this.emitInstalledChange();
    this.deps.logger.info("mods: install ok", { modId, version: manifest.version, filename });
    void this.deps.api.track(modId, "install/success");
    return { ok: true, modId };
  }
  async runUninstall(modId) {
    const installed = this.installed.find((m) => m.id === modId);
    if (installed === void 0) {
      return { ok: false, modId, message: "mod not installed" };
    }
    const resourcesRoot = this.resolveResourcesRoot();
    let fileFailed = false;
    const resolved = resolveSafePath(resourcesRoot, installed.filename);
    if (!resolved.ok) {
      this.deps.logger.warn("mods: uninstall safePath rejected", {
        modId,
        file: installed.filename,
        reason: resolved.reason
      });
      fileFailed = true;
    } else {
      try {
        await rm(resolved.path, { force: true });
      } catch (err) {
        fileFailed = true;
        this.deps.logger.warn("mods: uninstall file rm failed", {
          modId,
          file: installed.filename,
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
    this.installed = this.installed.filter((m) => m.id !== modId);
    await this.persistInstalled();
    this.emitInstalledChange();
    if (fileFailed) {
      return {
        ok: false,
        modId,
        reason: "fs-error",
        message: "removed state but file could not be deleted"
      };
    }
    this.deps.logger.info("mods: uninstall ok", { modId });
    return { ok: true, modId };
  }
  async fetchModManifest(modId) {
    const raw = await this.deps.api.fetchModInfo(modId);
    if (raw === null) return null;
    const decoded = decodeManifest(raw);
    if (!decoded.ok) {
      this.deps.logger.warn("mods: manifest decode failed", { modId, issue: decoded.issue });
      return null;
    }
    if (!manifestKeysAreConsistent(decoded.manifest)) {
      this.deps.logger.warn("mods: manifest sizeList/hashList key mismatch", { modId });
      return null;
    }
    return decoded.manifest;
  }
  /** `<MP>/mods` — родитель `resources/`, там же лежит `mods.bin`. */
  resolveModsFolder() {
    return join(multiplayerRoot(), MODS_FOLDER);
  }
  resolveResourcesRoot() {
    return join(this.resolveModsFolder(), MODS_RESOURCES_FOLDER);
  }
  upsertInstalled(entry) {
    const idx = this.installed.findIndex((m) => m.id === entry.id);
    if (idx >= 0) {
      this.installed[idx] = entry;
    } else {
      this.installed.push(entry);
    }
  }
  /**
   * Персистим установленное в ОБА стока, которые читает прод-лаунчер,
   * чтобы оба оставались взаимно совместимы:
   *   - реестровый `installedModsList` (source of truth для UI обоих
   *     лаунчеров) и
   *   - `<MP>/mods/mods.bin` (XOR-манифест, по которому
   *     `majestic-client.dll` грузит `.mjmd` в игре).
   * Async; await'ится каждой мутацией. Сбои логируются, но не фатальны —
   * икота записи не должна валить установку (память уже в правильном
   * состоянии и разослана в UI).
   *
   * Записи сериализуются через `persistChain` (см. док у поля).
   * `writeInstalledSinks` снапшотит `this.installed` в момент ИСПОЛНЕНИЯ,
   * не постановки в очередь — отложенная запись всегда уносит самое
   * свежее состояние. Цепочка не отравляется: запись реестра не
   * реджектится (winRegistry глотает всё сам), mods.bin — в try/catch.
   */
  persistInstalled() {
    this.persistChain = this.persistChain.then(() => this.writeInstalledSinks());
    return this.persistChain;
  }
  async writeInstalledSinks() {
    const ok = await this.deps.registry.write(JSON.stringify(this.installed));
    if (!ok) {
      this.deps.logger.warn("mods: failed to persist installedModsList to registry");
    }
    try {
      const modsFolder = this.resolveModsFolder();
      await mkdir(modsFolder, { recursive: true });
      await writeModsBin(modsFolder, this.installed);
    } catch (err) {
      this.deps.logger.warn("mods: failed to write mods.bin", {
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }
  emitProgress(progress) {
    for (const listener of this.progressListeners) {
      try {
        listener(progress);
      } catch (err) {
        this.deps.logger.warn("mods: progress listener threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
  emitInstalledChange() {
    const snapshot = this.installed.slice();
    for (const listener of this.installedListeners) {
      try {
        listener(snapshot);
      } catch (err) {
        this.deps.logger.warn("mods: installed-change listener threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
  emitCatalogInvalidated() {
    for (const listener of this.catalogInvalidatedListeners) {
      try {
        listener();
      } catch (err) {
        this.deps.logger.warn("mods: catalog-invalidated listener threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
}
