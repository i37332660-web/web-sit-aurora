import { GameFolderContract } from "../../shared/api/gameFolder";
import { emitEventToAll, registerInvoke } from "./bus";

export function registerGameFolderHandlers(container, opts = {}) {
  const gameFolder = container.resolve("gameFolderService");
  const migration = container.resolve("gameMigrationService");
  registerInvoke(GameFolderContract.get, () => gameFolder.getSnapshot(), opts);
  registerInvoke(
    GameFolderContract.setDisk,
    async ({ disk }) => {
      const result = await gameFolder.setDisk(disk);
      if (result.ok) {
        return { ok: true, snapshot: gameFolder.getSnapshot() };
      }
      return { ok: false, reason: result.error };
    },
    opts
  );
  registerInvoke(GameFolderContract.listDisks, () => gameFolder.listDisks(), opts);
  registerInvoke(
    GameFolderContract.listInstallableDisks,
    () => gameFolder.listInstallableDisks(),
    opts
  );
  registerInvoke(GameFolderContract.migrationPlan, ({ disk }) => migration.plan(disk), opts);
  registerInvoke(GameFolderContract.migrationStart, ({ disk }) => migration.start(disk), opts);
  registerInvoke(
    GameFolderContract.migrationCancel,
    () => {
      migration.cancel();
    },
    opts
  );
  registerInvoke(GameFolderContract.migrationPending, () => migration.pending(), opts);
  gameFolder.onChange((snapshot) => {
    emitEventToAll(GameFolderContract.onChange, snapshot);
  });
  migration.onProgress((progress) => {
    emitEventToAll(GameFolderContract.onMigrationProgress, progress);
  });
}
