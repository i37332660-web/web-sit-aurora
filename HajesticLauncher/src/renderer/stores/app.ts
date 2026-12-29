import { defineStore } from "pinia";
import { ref } from "vue";

export const useAppStore = defineStore("app", () => {
  const version = ref("");
  const channel = ref("alpha");
  const initialized = ref(false);
  let inflight = null;
  async function doInit(api) {
    const [v, c] = await Promise.all([api.getVersion(), api.getReleaseChannel()]);
    version.value = v;
    channel.value = c;
    initialized.value = true;
  }
  function init(api) {
    inflight ??= doInit(api);
    return inflight;
  }
  return { version: version, channel, initialized, init };
});
