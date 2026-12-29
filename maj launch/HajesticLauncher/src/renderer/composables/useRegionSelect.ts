import { computed } from "vue";
import { allowedRegionsByProject } from "../../shared/env/region";
import { useSharedApi } from "../api/index";
import { useAppStore } from "../stores/app";
import { useProject } from "./useProject";
import { useRegion } from "./useRegion";

export function useRegionSelect() {
  const api = useSharedApi();
  const app = useAppStore();
  const region = useRegion();
  const project = useProject();
  const regions = computed(() => allowedRegionsByProject(app.channel, project.value));
  function pick(next) {
    if (next !== region.value) void api.system.setRegion(next);
  }
  return { region, regions, pick: pick };
}
