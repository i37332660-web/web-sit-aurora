import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useNotificationStore = defineStore("notifications", () => {
  const current = ref([]);
  let nextId = 1;
  const timers = /* @__PURE__ */ new Map();
  function show(kind, message, autoDismissMs = 3500) {
    const id = nextId++;
    const next = { id, kind, message, autoDismissMs };
    current.value = [...current.value, next].slice(-3);
    if (autoDismissMs > 0) {
      const timer = setTimeout(() => {
        dismiss(id);
      }, autoDismissMs);
      timers.set(id, timer);
    }
    return id;
  }
  function dismiss(id) {
    const timer = timers.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.delete(id);
    }
    current.value = current.value.filter((n) => n.id !== id);
  }
  const success = (message, ms) => show("success", message, ms);
  const error = (message, ms) => show("error", message, ms);
  const warning = (message, ms) => show("warning", message, ms);
  const info = (message, ms) => show("info", message, ms);
  const hasAny = computed(() => current.value.length > 0);
  return {
    current,
    hasAny,
    show,
    dismiss,
    success,
    error,
    warning,
    info
  };
});
