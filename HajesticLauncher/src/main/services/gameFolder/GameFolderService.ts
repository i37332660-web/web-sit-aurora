import { constants } from "node:fs";
import { access, mkdir, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { err, ok } from "../../../shared/core/result";
import { CACHE_SUBDIR, DEFAULT_DISK, DISK_PATTERN, GAME_FILES_MIN_FREE_BYTES, GAME_FOLDER_CUSTOM, GAME_FOLDER_GENERAL, OLD_LAUNCHER_REG_DISKS, OLD_LAUNCHER_REG_KEY, OLD_LAUNCHER_REG_PATH, PREFS_KEY_GAME_DISK } from "../../../shared/game/gameFolder.constants";
import { ensureWritableDir } from "../../platform/acl";
import { probeFreeBytes, queryLogicalDisks } from "../../platform/logicalDisks";
import { readRegSz, writeRegSz } from "../../platform/winRegistry";

export class GameFolderService {
  constructor(deps) {
    this.deps = deps;
    this.enumerateDisks = deps.enumerateDisks ?? (() => this.defaultEnumerateDisks());
    this.checkInstall = deps.hasGameInstall ?? hasGameInstall;
  }
  deps;
  /** Разрешённый путь игровой папки. `null` до завершения `init()`. */
  gameFolder = null;
  /** Текущий активный диск, например `'C:'`. `null` зеркалит `gameFolder`. */
  disk = null;
  /** См. {@link GameFolderSnapshot.chosen}. */
  chosen = false;
  /** Живые подписчики — дёргаются при каждой смене диска/папки через `setDisk`. */
  listeners = /* @__PURE__ */ new Set();
  /** Перечислитель дисков — инъекция теста или дефолтный CIM+fallback. */
  enumerateDisks;
  /** Проверка наличия установки — инъекция теста или дефолтный size-walk. */
  checkInstall;
  /**
   * Подписка на смену диска/папки. Срабатывает только на успешном
   * `setDisk()` — не на начальной резолюции (она происходит один раз на
   * бутстрапе, до того как кто-либо успеет подписаться). Возвращает
   * функцию отписки.
   */
  onChange(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  getSnapshot() {
    return { disk: this.disk, folder: this.gameFolder, chosen: this.chosen };
  }
  emitChange() {
    const snapshot = this.getSnapshot();
    for (const listener of this.listeners) {
      try {
        listener(snapshot);
      } catch (err2) {
        this.deps.logger.warn("gameFolder: listener threw", {
          error: err2 instanceof Error ? err2.message : String(err2)
        });
      }
    }
  }
  /**
   * Резолюция диска на бутстрапе. Всегда завершается успешно (причины
   * каждого фоллбека логируются). Дальше лаунчер гейтит запуски через
   * `getGameFolder()` — если разрешённый диск оказался незаписываемым,
   * мы поднимаем `'game-folder-failed'` в момент `GameService.play`,
   * а не роняем весь бутстрап.
   */
  async init() {
    const normPrefs = normalizeDisk(this.deps.prefs.get(PREFS_KEY_GAME_DISK, ""));
    if (normPrefs !== null) {
      if (await this.tryAdoptDisk(normPrefs)) {
        if (!await this.checkInstall(normPrefs)) {
          const withFiles = await this.scanForInstalledDisk();
          if (withFiles !== null && withFiles !== normPrefs && await this.tryAdoptDisk(withFiles)) {
            this.chosen = true;
            this.deps.prefs.set(PREFS_KEY_GAME_DISK, withFiles);
            this.deps.logger.warn(
              "gameFolder: prefs disk empty, install found elsewhere; steering to disk with files",
              { prefsDisk: normPrefs, installDisk: withFiles }
            );
            return;
          }
        }
        this.chosen = true;
        this.deps.logger.info("gameFolder: using disk from our prefs", { disk: normPrefs });
        return;
      }
      this.deps.logger.warn("gameFolder: prefs disk unavailable; falling through", {
        disk: normPrefs
      });
    }
    const fromRegistry = normalizeDisk(
      await readRegSz(OLD_LAUNCHER_REG_PATH, OLD_LAUNCHER_REG_KEY, this.deps.logger)
    ) ?? await this.diskFromRegistryDisksJson();
    if (fromRegistry !== null && await this.checkInstall(fromRegistry) && await this.tryAdoptDisk(fromRegistry)) {
      this.chosen = true;
      this.deps.prefs.set(PREFS_KEY_GAME_DISK, fromRegistry);
      this.deps.logger.info("gameFolder: migration imported game_disk from old launcher", {
        disk: fromRegistry
      });
      return;
    }
    const scanned = await this.scanForInstalledDisk();
    if (scanned !== null && await this.tryAdoptDisk(scanned)) {
      this.chosen = true;
      this.deps.prefs.set(PREFS_KEY_GAME_DISK, scanned);
      this.deps.logger.info("gameFolder: using disk from install scan", {
        disk: scanned,
        // Что говорил реестр vs куда реально ушли — видно расхождение
        // (протухший game_disk → берём диск с файлами).
        registryHint: fromRegistry
      });
      return;
    }
    if (fromRegistry !== null && await this.tryAdoptDisk(fromRegistry)) {
      this.chosen = true;
      this.deps.prefs.set(PREFS_KEY_GAME_DISK, fromRegistry);
      this.deps.logger.info("gameFolder: adopting old-launcher game_disk (no install yet)", {
        disk: fromRegistry
      });
      return;
    }
    if (await this.tryAdoptDisk(DEFAULT_DISK)) {
      this.deps.logger.info("gameFolder: using default disk (unconfirmed)", { disk: DEFAULT_DISK });
      return;
    }
    this.deps.logger.error("gameFolder: no usable disk found", {
      triedPrefs: normPrefs,
      triedRegistry: fromRegistry,
      triedDefault: DEFAULT_DISK
    });
  }
  /** Запасной источник буквы диска: orig-JSON `disks` → поле `selectedDisk`. */
  async diskFromRegistryDisksJson() {
    const raw = await readRegSz(OLD_LAUNCHER_REG_PATH, OLD_LAUNCHER_REG_DISKS, this.deps.logger);
    if (raw === null) return null;
    try {
      const parsed = JSON.parse(raw);
      return typeof parsed.selectedDisk === "string" ? normalizeDisk(parsed.selectedDisk) : null;
    } catch {
      return null;
    }
  }
  /**
   * Ищет диск с УЖЕ установленными файлами игры (тяжёлый кэш в
   * `<disk>\Games\MAJESTIC_GTA\cache`). Несистемные диски проверяем первыми —
   * установка на системном и так подхватится дефолтной веткой; цель скана —
   * найти `G:` и подобные. `null`, если установки нет нигде.
   */
  async scanForInstalledDisk() {
    const letters = await this.listDisks();
    const system = (process.env["SystemDrive"] ?? DEFAULT_DISK).toUpperCase();
    const ordered = [...letters.filter((l) => l !== system), ...letters.filter((l) => l === system)];
    for (const disk of ordered) {
      if (await this.checkInstall(disk)) return disk;
    }
    return null;
  }
  /**
   * Абсолютный путь игровой папки (`<disk>\Games\MAJESTIC_GTA`). `null`,
   * если `init()` не нашёл записываемый диск — вызывающие (GameService)
   * превращают это в типизированный отказ запуска с понятным тостом.
   */
  getGameFolder() {
    return this.gameFolder;
  }
  /** Текущая активная буква диска (`'C:'`, `'D:'`, …) или `null`. */
  getSelectedDisk() {
    return this.disk;
  }
  /**
   * Буквы дисков с доступным корнем (`['C:', 'D:']`). Пробует все 26
   * кандидатов параллельно — `access(F_OK)` на корне дешёвый сисколл,
   * отключённые буквы отваливаются быстро. Кормит дропдаун дисков в
   * настройках «Игровые файлы»; записываемость здесь НЕ проверяется
   * (это работа `setDisk` — он умеет выдать точную причину ошибки).
   */
  async listDisks() {
    const candidates = Array.from({ length: 26 }, (_, i) => `${String.fromCharCode(65 + i)}:`);
    const probed = await Promise.all(
      candidates.map(async (letter) => {
        try {
          await access(`${letter}\\`, constants.F_OK);
          return letter;
        } catch {
          return null;
        }
      })
    );
    return probed.filter((letter) => letter !== null);
  }
  /**
   * Диски-кандидаты под установку игровых файлов с местом + пригодностью.
   * Кормит гейт первого запуска (авто-выбор системного/единственного
   * подходящего) и модалку выбора диска (показ места). `suitable` —
   * фиксированный диск И свободно `>= GAME_FILES_MIN_FREE_BYTES` (место
   * неизвестно → оптимистично true). `isSystem` — системный диск Windows.
   */
  async listInstallableDisks() {
    const raw = await this.enumerateDisks();
    const system = (process.env["SystemDrive"] ?? DEFAULT_DISK).toUpperCase();
    return Promise.all(
      raw.filter((d) => DISK_PATTERN.test(d.disk)).map(async (d) => ({
        disk: d.disk,
        freeBytes: d.freeBytes,
        suitable: d.fixed && (d.freeBytes === null || d.freeBytes >= GAME_FILES_MIN_FREE_BYTES),
        isSystem: d.disk === system,
        // Уже стоит установка → рендер-гейт берёт диск без вопроса о месте.
        installed: await this.checkInstall(d.disk)
      }))
    );
  }
  /**
   * Дефолтный перечислитель: PowerShell CIM (буква + тип + место одним
   * вызовом). При сбое (не-Windows / PowerShell недоступен) — нативный
   * перебор A:–Z + `statfs`; тип там неизвестен, считаем фиксированным,
   * чтобы не отсечь реальные диски (пригодность тогда решает только место).
   */
  async defaultEnumerateDisks() {
    const cim = await queryLogicalDisks(this.deps.logger);
    if (cim !== null) {
      return cim.map((d) => ({ disk: d.disk, freeBytes: d.freeBytes, fixed: d.driveType === 3 }));
    }
    const letters = await this.listDisks();
    return Promise.all(
      letters.map(async (disk) => ({
        disk,
        freeBytes: await probeFreeBytes(`${disk}\\`, this.deps.logger),
        fixed: true
      }))
    );
  }
  /**
   * Переключиться на новый диск. Перед персистом валидирует формат и
   * записываемость. Вызывается из settings UI (v15); до него путь был
   * через прямую правку реестра + рестарт.
   */
  async setDisk(disk) {
    const normalised = disk.toUpperCase();
    if (!DISK_PATTERN.test(normalised)) {
      return err("invalid-format");
    }
    const adopted = await this.tryAdoptDisk(normalised, true);
    if (!adopted) {
      try {
        await access(`${normalised}\\`, constants.F_OK);
      } catch {
        return err("disk-not-found");
      }
      this.deps.logger.warn("gameFolder: setDisk rejected, disk not writable", {
        disk: normalised
      });
      return err("disk-not-writable");
    }
    this.chosen = true;
    this.deps.prefs.set(PREFS_KEY_GAME_DISK, normalised);
    void writeRegSz(OLD_LAUNCHER_REG_PATH, OLD_LAUNCHER_REG_KEY, normalised, this.deps.logger);
    this.emitChange();
    return ok(void 0);
  }
  /**
   * Пробует `<disk>\Games\MAJESTIC_GTA`, создавая папку по требованию.
   * `true`, если путь существует и записываем; иначе `false`.
   * Используется всеми тремя ветками `init()` и `setDisk()`. На сбое
   * логирует в `debug` — `init()` агрегирует и перелогирует в `error`,
   * только если упали все источники.
   */
  async tryAdoptDisk(disk, allowElevation = false) {
    const folder = join(disk, GAME_FOLDER_GENERAL, GAME_FOLDER_CUSTOM);
    if (allowElevation) {
      const ready = await ensureWritableDir(folder, {
        logger: this.deps.logger,
        sudoExec: this.deps.sudoExec
      });
      if (!ready) return false;
    } else {
      try {
        await mkdir(folder, { recursive: true });
        await access(folder, constants.W_OK);
      } catch (err2) {
        this.deps.logger.debug("gameFolder: disk not usable", {
          disk,
          folder,
          error: err2 instanceof Error ? err2.message : String(err2)
        });
        return false;
      }
    }
    this.gameFolder = folder;
    this.disk = disk;
    return true;
  }
}

export function cacheRootFor(gameFolder) {
  return join(gameFolder, CACHE_SUBDIR);
}

export function gameFolderFor(disk) {
  return join(disk, GAME_FOLDER_GENERAL, GAME_FOLDER_CUSTOM);
}

function normalizeDisk(raw) {
  const letter = /^([A-Z])/.exec((raw ?? "").trim().toUpperCase())?.[1];
  return letter !== void 0 ? `${letter}:` : null;
}

const INSTALL_MIN_BYTES = 1024 ** 3;

async function hasGameInstall(disk) {
  return dirSizeReaches(cacheRootFor(gameFolderFor(disk)), INSTALL_MIN_BYTES);
}

async function dirSizeReaches(dir, threshold) {
  let total = 0;
  const walk = async (d) => {
    const entries = await readdir(d, { withFileTypes: true }).catch(() => null);
    if (entries === null) return false;
    for (const entry of entries) {
      const p = join(d, entry.name);
      if (entry.isDirectory()) {
        if (await walk(p)) return true;
      } else if (entry.isFile()) {
        try {
          total += (await stat(p)).size;
        } catch {
        }
        if (total >= threshold) return true;
      }
    }
    return false;
  };
  return walk(dir);
}
