import { rm } from "node:fs/promises";
import { join } from "node:path";
import { multiplayerRoot } from "../backup/BackupService";
import { BACKUP_FOLDER_NAME } from "../game/drm";
import { CONFIG_FILE_NAME, CRASH_FOLDER, LOGS_FOLDER } from "../game/launchConfig";

export class MaintenanceService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  /**
   * Удаляет одноразовые данные лаунчера под общей папкой Multiplayer:
   * staging-папку бэкапа, пер-серверный `majestic.json`, логи и
   * крашдампы патчера. Best-effort по каждой цели — залоченная или
   * отсутствующая запись логируется и пропускается, остальное не
   * прерывается (совпадает с продовским try/catch-на-каждую-папку).
   */
  async clearCache() {
    const root = multiplayerRoot();
    const targets = [
      join(root, BACKUP_FOLDER_NAME),
      join(root, CONFIG_FILE_NAME),
      join(root, LOGS_FOLDER),
      join(root, CRASH_FOLDER)
    ];
    for (const target of targets) {
      try {
        await rm(target, { recursive: true, force: true });
      } catch (err) {
        this.deps.logger.warn("maintenance.clearCache: target not removed", {
          target,
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
    this.deps.logger.info("maintenance.clearCache: done", { root });
  }
  /**
   * Сносит дисковый кэш UI-ассетов (`<userData>/asset-cache`). Безвредно:
   * картинки/иконки/звуки просто перекачаются при следующем показе. Каталог
   * пересоздаётся лениво при первой записи (mkdir на запись в installAssetCache).
   * Best-effort — залоченный файл логируем и не валим операцию.
   */
  async clearAssetCache() {
    try {
      await rm(this.deps.assetCacheDir, { recursive: true, force: true });
      this.deps.logger.info("maintenance.clearAssetCache: done", { dir: this.deps.assetCacheDir });
    } catch (err) {
      this.deps.logger.warn("maintenance.clearAssetCache: not removed", {
        dir: this.deps.assetCacheDir,
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }
  /**
   * Чинит NTFS-права на игровых файлах: рекурсивно выдаёт «Everyone»
   * полный доступ (с наследованием) и на игровую папку, и на общую
   * Multiplayer. Один элевированный батч → один UAC-промпт. Reject,
   * если юзер отклонил элевацию или команда упала.
   */
  async fixPermissions() {
    const result = await this.deps.permissionsRepair.repair();
    if (!result.ok) {
      throw new Error(result.error);
    }
  }
  /**
   * Принудительная полная проверка целостности на следующем запуске:
   * сносим хэш-кэш — без него short-circuit невозможен и каждый файл
   * перехэшируется. Эквивалент продовского `setForceReverifyFiles(true)`.
   */
  async forceReverify() {
    await this.deps.hashCache.clear();
  }
}
