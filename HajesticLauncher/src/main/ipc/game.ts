import { GameContract } from "../../shared/api/game";
import { isGameProcessAlive, killGameProcesses } from "../game/processes";
import { emitEventToAll, registerInvoke } from "./bus";

export function registerGameHandlers(container, opts = {}) {
  const game = container.resolve("gameService");
  const logger = container.resolve("loggerFactory").createLogger("game-process");
  registerInvoke(GameContract.play, (input) => game.play(input), opts);
  registerInvoke(
    GameContract.cancel,
    () => {
      game.cancel();
    },
    opts
  );
  registerInvoke(GameContract.getState, () => game.getState(), opts);
  registerInvoke(GameContract.isProcessAlive, () => isGameProcessAlive(), opts);
  registerInvoke(
    GameContract.killProcesses,
    async () => {
      await killGameProcesses(logger);
    },
    opts
  );
  game.onChange((state) => {
    emitEventToAll(GameContract.onState, state);
  });
}
