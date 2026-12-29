import { GameInstallContract } from "../../shared/api/gameInstall";
import { emitEventToAll, registerInvoke } from "./bus";

export function registerGameInstallHandlers(container, opts = {}) {
  const service = container.resolve("gameInstallService");
  registerInvoke(GameInstallContract.detect, () => service.detect(), opts);
  registerInvoke(GameInstallContract.validate, ({ path }) => service.validate(path), opts);
  registerInvoke(GameInstallContract.setPath, (input) => service.setPath(input), opts);
  registerInvoke(GameInstallContract.get, () => service.get(), opts);
  registerInvoke(
    GameInstallContract.clear,
    () => {
      service.clear();
    },
    opts
  );
  service.onChange((install) => {
    emitEventToAll(GameInstallContract.onChange, install);
  });
}
