import { defineStore } from "pinia";
import { computed, ref, shallowRef } from "vue";
import { toApiError } from "../api/bridgeError";
import { useMainApi } from "../api/index";

export const useMasterlistStore = defineStore("masterlist", () => {
  const api = useMainApi();
  const snapshot = shallowRef(null);
  const loading = ref(false);
  const lastError = ref(null);
  api.masterlist.getSnapshot().then((s) => {
    if (s !== null) {
      snapshot.value = s;
      return;
    }
    void refresh();
  }).catch(() => {
    void refresh();
  });
  api.masterlist.onSnapshot((s) => {
    snapshot.value = s;
    lastError.value = null;
  });
  api.system.onRegion(() => {
    void refresh();
  });
  async function refresh() {
    if (loading.value) return snapshot.value;
    loading.value = true;
    lastError.value = null;
    try {
      const next = await api.masterlist.refresh();
      snapshot.value = next;
      return next;
    } catch (raw) {
      lastError.value = toApiError(raw);
      return null;
    } finally {
      loading.value = false;
    }
  }
  const servers = computed(() => snapshot.value?.servers ?? []);
  const totalOnline = computed(() => snapshot.value?.totalOnline ?? 0);
  const hasData = computed(() => snapshot.value !== null);
  return {
    snapshot,
    loading,
    lastError,
    servers,
    totalOnline,
    hasData,
    refresh
  };
});
