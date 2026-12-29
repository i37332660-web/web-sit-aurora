import { computed, onMounted, ref } from "vue";

export function isMaximizable(api) {
  return "maximize" in api && "isMaximized" in api;
}

export function useWindowControls(api) {
  const maximized = ref(false);
  const canMaximize = computed(() => isMaximizable(api));
  async function sync() {
    if (!isMaximizable(api)) return;
    try {
      maximized.value = await api.isMaximized();
    } catch {
    }
  }
  function minimize() {
    void api.minimize();
  }
  async function toggleMaximize() {
    if (!isMaximizable(api)) return;
    try {
      const result = await api.maximize();
      maximized.value = result.maximized;
    } catch {
    }
  }
  function close() {
    void api.quit();
  }
  onMounted(() => {
    void sync();
  });
  return { maximized, canMaximize, minimize, toggleMaximize, close, sync };
}
