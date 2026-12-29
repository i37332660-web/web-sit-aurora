import { computed } from "vue";
import { useMasterlistStore } from "../stores/masterlist";
import { useProjectStore } from "../stores/project";
import { useSettingsStore } from "../stores/settings";

export function useServerCategories() {
  const masterlist = useMasterlistStore();
  const settings = useSettingsStore();
  const project = useProjectStore();
  const projectServers = computed(() => {
    const isRo = project.current === "ro";
    return masterlist.servers.filter((s) => isRo ? s.project === "ro" : s.project !== "ro");
  });
  const visible = computed(
    () => projectServers.value.filter((s) => /^(berlin|берлин)(?:$|[\s_-])/i.test(s.name) && !s.isTest && s.showInLauncher).slice(0, 1)
  );
  const recommended = computed(
    () => []
  );
  const lastVisited = computed(() => null);
  const all = computed(() => {
    return [...visible.value].sort((a, b2) => {
      if (a.isTest !== b2.isTest) {
        return a.isTest ? -1 : 1;
      }
      if (a.isTest && b2.isTest) {
        return a.name.localeCompare(b2.name, void 0, { numeric: true });
      }
      return a.players - b2.players;
    });
  });
  const isEmpty = computed(() => visible.value.length === 0);
  return { recommended, lastVisited, all, projectServers, isEmpty };
}
