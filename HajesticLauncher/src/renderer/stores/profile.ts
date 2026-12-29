import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { useMainApi } from "../api/index";

export const useProfileStore = defineStore("profile", () => {
  const api = useMainApi();
  const user = ref(null);
  const loading = ref(false);
  const profileFetched = ref(false);
  const avatarVersion = ref(0);
  const avatarSrc = computed(() => {
    if (!profileFetched.value) return void 0;
    const raw = user.value?.avatarUrl;
    if (!raw) return void 0;
    const url = raw.replace("://cdn.majestic-files.net/", "://cdn-world.majestic-files.net/");
    if (avatarVersion.value === 0) return url;
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}v=${String(avatarVersion.value)}`;
  });
  async function uploadAvatar(image) {
    await api.auth.uploadAvatar(image);
    await refreshProfile();
    avatarVersion.value += 1;
  }
  async function load() {
    if (user.value !== null || loading.value) return;
    loading.value = true;
    try {
      user.value = await api.auth.getCurrentUser();
      profileFetched.value = true;
    } catch (err) {
      console.error("profile load failed", err);
    } finally {
      loading.value = false;
    }
  }
  async function refreshProfile() {
    loading.value = true;
    try {
      user.value = await api.auth.getCurrentUser();
      profileFetched.value = true;
    } catch (err) {
      console.error("profile refresh failed", err);
    } finally {
      loading.value = false;
    }
  }
  void load();
  api.auth.onAuthState((snapshot) => {
    if (snapshot.state === "signed-in" && snapshot.user) user.value = snapshot.user;
  });
  const sessions = ref([]);
  const sessionsLoading = ref(false);
  const sessionsError = ref(false);
  async function loadSessions() {
    sessionsLoading.value = true;
    sessionsError.value = false;
    try {
      sessions.value = await api.auth.getSessions();
    } catch (err) {
      console.error("sessions load failed", err);
      sessionsError.value = true;
    } finally {
      sessionsLoading.value = false;
    }
  }
  async function deleteSession(id) {
    await api.auth.deleteSession({ id });
    await loadSessions();
  }
  async function deleteOtherSessions() {
    const res = await api.auth.deleteOtherSessions();
    await loadSessions();
    return res;
  }
  const HISTORY_CHUNK = 20;
  const history = ref([]);
  const historyLoading = ref(false);
  const historyDone = ref(false);
  const historyError = ref(false);
  function resetHistory() {
    history.value = [];
    historyDone.value = false;
    historyError.value = false;
  }
  async function loadHistoryPage() {
    if (historyLoading.value || historyDone.value) return;
    historyLoading.value = true;
    try {
      const page = await api.auth.getLoginHistory({
        limit: HISTORY_CHUNK,
        offset: history.value.length
      });
      history.value = [...history.value, ...page];
      if (page.length < HISTORY_CHUNK) historyDone.value = true;
    } catch (err) {
      console.error("history load failed", err);
      historyError.value = true;
      historyDone.value = true;
    } finally {
      historyLoading.value = false;
    }
  }
  return {
    user,
    loading,
    load,
    refreshProfile,
    avatarSrc,
    uploadAvatar,
    sessions,
    sessionsLoading,
    sessionsError,
    loadSessions,
    deleteSession,
    deleteOtherSessions,
    history,
    historyLoading,
    historyDone,
    historyError,
    resetHistory,
    loadHistoryPage,
    changeEmailRequest: (p) => api.auth.changeEmailRequest(p),
    changeEmailConfirm: (p) => api.auth.changeEmailConfirm(p),
    requestPasswordChange: () => api.auth.requestPasswordChange(),
    confirmPasswordChange: (p) => api.auth.confirmPasswordChange(p),
    totpEnable: () => api.auth.totpEnable(),
    // Оптимистично переключаем локальный флаг после успеха. Пост-оп
    // auth-бродкаст может прийти без юзера (refetch на main упал/устарел),
    // оставив `twoFactorEnabled` несвежим; запись после await перебивает его.
    totpConfirm: async (p) => {
      const res = await api.auth.totpConfirm(p);
      if (user.value) user.value = { ...user.value, twoFactorEnabled: true };
      return res;
    },
    totpDisable: async (p) => {
      await api.auth.totpDisable(p);
      if (user.value) user.value = { ...user.value, twoFactorEnabled: false };
    },
    logout: () => api.auth.logout()
  };
});
