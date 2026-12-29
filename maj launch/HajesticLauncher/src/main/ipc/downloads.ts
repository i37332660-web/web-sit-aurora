import { DownloadsContract } from "../../shared/api/downloads";
import { emitEventToAll, registerInvoke } from "./bus";

export function registerDownloadsHandlers(container, opts = {}) {
  const downloads = container.resolve("downloadService");
  registerInvoke(
    DownloadsContract.start,
    async (input) => {
      await downloads.start(input);
    },
    opts
  );
  registerInvoke(DownloadsContract.cancel, () => downloads.cancel(), opts);
  downloads.onProgress((p) => {
    emitEventToAll(DownloadsContract.onProgress, p);
  });
  downloads.onComplete((c) => {
    emitEventToAll(DownloadsContract.onComplete, c);
  });
}
