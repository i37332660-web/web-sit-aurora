import { onMounted, onUnmounted, ref } from "vue";
import { useSharedApi } from "../api/index";

export function useProject() {
  const api = useSharedApi();
  const project = ref(null);
  let stop = null;
  onMounted(() => {
    stop = api.project.onChange((p) => {
      project.value = p;
    });
    api.project.get().then((p) => {
      project.value = p;
    }).catch(() => {
    });
  });
  onUnmounted(() => {
    stop?.();
  });
  return project;
}
