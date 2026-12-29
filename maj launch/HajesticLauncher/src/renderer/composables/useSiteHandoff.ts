import { ref } from "vue";
import { useMainApi } from "../api/index";
import { resolveSiteLinks } from "../config/links";
import { useProjectStore } from "../stores/project";
import { useRegion } from "./useRegion";

export const REDIRECT_PATHS = {
  deposit: "/?tab=topup",
  cabinet: void 0
};

export function useSiteHandoff(kind) {
  const api = useMainApi();
  const project = useProjectStore();
  const region = useRegion();
  const pending = ref(false);
  async function open() {
    if (pending.value) return;
    pending.value = true;
    try {
      const redirectPath = REDIRECT_PATHS[kind];
      const { url } = await api.auth.createHandoff(
        redirectPath === void 0 ? {} : { redirectPath }
      );
      await api.system.openExternal(url);
    } catch {
      await api.system.openExternal(resolveSiteLinks(project.current, region.value)[kind]).catch(() => void 0);
    } finally {
      pending.value = false;
    }
  }
  return { pending, open };
}
