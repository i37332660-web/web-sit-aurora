import { err, ok } from "../../shared/core/result";
import { multiplayerRoot } from "../backup/BackupService";
import { buildFixPermissionsCommand } from "../platform/acl";

export class PermissionsRepairService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  async repair() {
    const paths = [this.deps.gameFolder.getGameFolder(), multiplayerRoot()].filter(
      (p) => p !== null
    );
    if (paths.length === 0) {
      return err("no-paths");
    }
    const command = buildFixPermissionsCommand(paths);
    return new Promise((resolve) => {
      this.deps.sudoExec(command, { name: "Majestic Launcher" }, (error, stdout, stderr) => {
        if (error) {
          this.deps.logger.error("permissionsRepair: elevated command failed", {
            error: error.message,
            stdout: stdout?.toString(),
            stderr: stderr?.toString()
          });
          resolve(err("elevation-failed"));
        } else {
          this.deps.logger.info("permissionsRepair: done", { paths });
          resolve(ok(void 0));
        }
      });
    });
  }
}
