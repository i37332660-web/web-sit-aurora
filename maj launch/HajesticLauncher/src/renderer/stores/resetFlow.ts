import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useResetFlowStore = defineStore("resetFlow", () => {
  const email = ref("");
  const emailSent = computed(() => email.value.length > 0);
  function reset() {
    email.value = "";
  }
  return { email, emailSent, reset };
});
