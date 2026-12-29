import { rm, stat } from "node:fs/promises";
import { join } from "node:path";
import sudoPrompt from "@vscode/sudo-prompt";

const BLOCKING_FILES = ["commandline.txt"];

export class GtaPathSanitizer {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  async cleanIfNeeded(gtaPath) {
    const found = await this.detectBlocking(gtaPath);
    if (found.length === 0) {
      return { ok: true, cleanedFiles: [] };
    }
    this.deps.logger.info("gta-path: blocking files detected", { files: found });
    const stillBlocking = await this.tryPlainDelete(found);
    if (stillBlocking.length === 0) {
      return { ok: true, cleanedFiles: found };
    }
    this.deps.logger.info("gta-path: plain delete denied — escalating to UAC", {
      files: stillBlocking
    });
    if (this.deps.onElevationNeeded) {
      try {
        this.deps.onElevationNeeded(stillBlocking);
      } catch (err) {
        this.deps.logger.warn("gta-path: onElevationNeeded hook threw", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
    return this.elevatedDelete(stillBlocking, found);
  }
  /**
   * Пробует каждое имя из `BLOCKING_FILES` под `gtaPath` и возвращает
   * абсолютные пути тех, что реально существуют как файлы. Симлинки и
   * каталоги игнорируются — целимся только в буквальные юзерские файлы.
   */
  async detectBlocking(gtaPath) {
    const found = [];
    for (const name of BLOCKING_FILES) {
      const fullPath = join(gtaPath, name);
      try {
        const s = await stat(fullPath);
        if (s.isFile()) found.push(fullPath);
      } catch {
      }
    }
    return found;
  }
  /**
   * Пробует `fs.rm` на каждом пути. Возвращает пути, которые после
   * этого всё ещё существуют (т.е. требуют элевации). EPERM / EACCES →
   * остаются в списке «всё ещё блокирует». Любой другой сбой
   * (ENOENT-гонка и т.п.) трактуется как успех — файла нет, делать нечего.
   */
  async tryPlainDelete(paths) {
    const stillBlocking = [];
    for (const path of paths) {
      try {
        await rm(path, { force: true });
        this.deps.logger.info("gta-path: plain delete succeeded", { path });
      } catch (err) {
        const code = err.code;
        if (code === "EPERM" || code === "EACCES") {
          stillBlocking.push(path);
        } else {
          this.deps.logger.warn("gta-path: plain delete unexpected error, treating as cleared", {
            path,
            error: err instanceof Error ? err.message : String(err),
            code
          });
        }
      }
    }
    return stillBlocking;
  }
  /**
   * Поднимает UAC через `@vscode/sudo-prompt` и удаляет упёршиеся пути
   * одним элевированным шеллом. Команда — `del /F /Q "<path>"`,
   * сцепленная через `&&`, так что частичный сбой останавливает батч —
   * но на практике все пути это независимые файлы, «всё или ничего»
   * реальным риском не является.
   *
   * `cleanedFiles` отдаёт НАДмножество — всё, что успешно удалили по
   * обычному + элевированному пути, чтобы лог вызывающего видел полную
   * картину.
   */
  elevatedDelete(stillBlocking, allFound) {
    const cmd = stillBlocking.map((p) => `del /F /Q "${p}"`).join(" && ");
    return new Promise((resolve) => {
      sudoPrompt.exec(cmd, { name: "Majestic Launcher" }, (error) => {
        if (error) {
          this.deps.logger.warn("gta-path: elevated delete failed/denied", {
            files: stillBlocking,
            error: error.message
          });
          resolve({
            ok: false,
            reason: "gta-path-blocked",
            files: stillBlocking,
            message: `couldn't delete blocking files: ${stillBlocking.join(", ")}`
          });
          return;
        }
        this.deps.logger.info("gta-path: elevated delete succeeded", { files: stillBlocking });
        resolve({ ok: true, cleanedFiles: allFound });
      });
    });
  }
}
