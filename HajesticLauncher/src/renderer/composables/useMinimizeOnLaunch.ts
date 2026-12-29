import { watch } from "vue";
import { useMainApi } from "../api/index";
import { useGameStore } from "../stores/game";
import { useSettingsStore } from "../stores/settings";

export function useMinimizeOnLaunch() {
  const api = useMainApi();
  const settings = useSettingsStore();
  const game = useGameStore();
  watch(
    () => game.state.kind,
    (kind) => {
      if (kind === "running" && settings.hideAfterBootGame) {
        void api.app.minimize();
      }
    }
  );
}
