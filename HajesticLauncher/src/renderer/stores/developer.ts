import { defineStore } from "pinia";
import { ref } from "vue";
import { useMainApi } from "../api/index";

export const useDeveloperStore = defineStore("developer", () => {
  const api = useMainApi();
  const flags = ref(null);
  let loaded = false;
  async function load() {
    if (loaded) return;
    loaded = true;
    try {
      flags.value = await api.developer.getFlags();
    } catch (err) {
      console.error("developer flags load failed", err);
      loaded = false;
    }
  }
  async function setFlag(key, value) {
    flags.value = await api.developer.setFlag(key, value);
  }
  return { flags, load, setFlag };
});
