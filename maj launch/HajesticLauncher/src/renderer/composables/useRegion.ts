import { onMounted, onUnmounted, ref } from "vue";
import { useSharedApi } from "../api/index";

export function useRegion() {
  const api = useSharedApi();
  const region = ref("ru");
  let stop = null;
  onMounted(() => {
    stop = api.system.onRegion((r) => {
      region.value = r;
    });
    api.system.getRegion().then((r) => {
      region.value = r;
    }).catch(() => {
    });
  });
  onUnmounted(() => {
    stop?.();
  });
  return region;
}
