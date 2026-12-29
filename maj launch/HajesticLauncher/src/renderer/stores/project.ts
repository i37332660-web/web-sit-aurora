import { defineStore } from "pinia";
import { ref } from "vue";
import { useMainApi } from "../api/index";

export const useProjectStore = defineStore("project", () => {
  const api = useMainApi();
  const current = ref(null);
  const loaded = ref(false);
  const setting = ref(false);
  api.project.get().then((p) => {
    current.value = p;
    loaded.value = true;
  }).catch(() => {
    loaded.value = true;
  });
  api.project.onChange((p) => {
    current.value = p;
  });
  const setProject = async (project) => {
    if (setting.value) return current.value;
    setting.value = true;
    try {
      const effective = await api.project.set(project);
      current.value = effective;
      return effective;
    } finally {
      setting.value = false;
    }
  };
  return { current, loaded, setting, setProject };
});
