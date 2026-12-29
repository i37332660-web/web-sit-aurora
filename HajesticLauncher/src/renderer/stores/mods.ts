import { useIntervalFn } from "@vueuse/core";
import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../api/index";
import { useGameStore } from "./game";
import { useNotificationStore } from "./notifications";

export const ACTIVITY_POLL_MS = 12e4;

export const useModsStore = defineStore("mods", () => {
  const api = useMainApi();
  const notify = useNotificationStore();
  const { t } = useI18n();
  const catalog = ref([]);
  const categories = ref([]);
  const installed = ref([]);
  const progress = ref(null);
  const loading = ref(false);
  const loaded = ref(false);
  const installing = ref(null);
  const userState = ref(/* @__PURE__ */ new Map());
  const optimistic = ref(/* @__PURE__ */ new Map());
  const baseline = ref(/* @__PURE__ */ new Map());
  let loadedOnce = false;
  const cancelRequested = ref(false);
  const installedIds = computed(() => new Set(installed.value.map((m2) => m2.id)));
  api.mods.onInstalledChange((next) => {
    installed.value = next;
  });
  api.mods.onProgress((p) => {
    progress.value = p;
  });
  api.mods.onCatalogInvalidated(() => {
    loadedOnce = false;
    void loadCatalog();
  });
  async function loadCategories() {
    const cached = await api.mods.listCategories();
    categories.value = cached.length > 0 ? cached : await api.mods.refreshCategories();
  }
  async function loadCatalog() {
    if (loadedOnce) return;
    loading.value = true;
    try {
      const cached = await api.mods.listCatalog();
      catalog.value = cached.length > 0 ? cached : await api.mods.refreshCatalog();
      await loadCategories();
      installed.value = await api.mods.listInstalled();
      loadedOnce = true;
    } catch {
      notify.error(t("mods.errors.catalog-missing"));
    } finally {
      loading.value = false;
      loaded.value = true;
    }
    await refreshState();
  }
  async function refreshCatalog() {
    loading.value = true;
    try {
      catalog.value = await api.mods.refreshCatalog();
      categories.value = await api.mods.refreshCategories();
      installed.value = await api.mods.listInstalled();
      loadedOnce = true;
    } catch {
      notify.error(t("mods.errors.catalog-missing"));
    } finally {
      loading.value = false;
      loaded.value = true;
    }
    await refreshState();
  }
  async function refreshInstalled() {
    try {
      installed.value = await api.mods.listInstalled();
    } catch {
    }
  }
  async function refreshState() {
    try {
      const state = await api.mods.refreshState();
      userState.value = new Map(state.map((s) => [s.modId, s]));
      baseline.value = new Map(state.map((s) => [s.modId, s.reaction]));
    } catch {
    }
  }
  function reactionFor(modId) {
    const pending = optimistic.value.get(modId);
    if (pending !== void 0) return pending;
    return userState.value.get(modId)?.reaction ?? null;
  }
  function displayLikes(mod) {
    if (mod.likes === void 0) return 0;
    const base = mod.likes;
    const shown = reactionFor(mod.id);
    const counted = baseline.value.get(mod.id) ?? null;
    if (shown === "like" && counted !== "like") return base + 1;
    if (shown !== "like" && counted === "like") return Math.max(0, base - 1);
    return base;
  }
  async function toggleReaction(modId, kind) {
    const next = reactionFor(modId) === kind ? null : kind;
    optimistic.value = new Map(optimistic.value).set(modId, next);
    try {
      const result = await api.mods.setReaction(modId, next);
      if (result.ok) {
        userState.value = new Map(result.state.map((s) => [s.modId, s]));
      } else {
        notify.error(t("mods.errors.reaction-failed"));
      }
    } catch {
      notify.error(t("mods.errors.reaction-failed"));
    } finally {
      const cleaned = new Map(optimistic.value);
      cleaned.delete(modId);
      optimistic.value = cleaned;
    }
  }
  let sectionRefs = 0;
  let ticking = false;
  async function tick() {
    if (document.hidden) return;
    if (ticking) return;
    ticking = true;
    try {
      const fresh = await api.mods.refreshCatalog();
      if (fresh.length > 0) catalog.value = fresh;
      installed.value = await api.mods.listInstalled();
      await refreshState();
    } catch {
    } finally {
      ticking = false;
    }
  }
  const poll = useIntervalFn(
    () => {
      void tick();
    },
    ACTIVITY_POLL_MS,
    { immediate: false }
  );
  function enterModsSection() {
    sectionRefs += 1;
    if (sectionRefs === 1) poll.resume();
  }
  function leaveModsSection() {
    sectionRefs = Math.max(0, sectionRefs - 1);
    if (sectionRefs === 0) poll.pause();
  }
  const aliveGateBusy = ref(false);
  async function confirmModsGate() {
    aliveGateBusy.value = true;
    try {
      return await useGameStore().confirmKillIfAlive("mods");
    } finally {
      aliveGateBusy.value = false;
    }
  }
  async function install(modId, label) {
    if (!await confirmModsGate()) return;
    if (installing.value !== null) return;
    installing.value = { id: modId, label };
    try {
      const result = await api.mods.install(modId);
      if (result.ok) {
        notify.success(t("mods.notifications.installed", { id: label }));
      } else if (!cancelRequested.value) {
        notify.error(localiseFailure(result.reason, result.message));
      }
    } finally {
      installing.value = null;
      progress.value = null;
      cancelRequested.value = false;
    }
  }
  async function cancelInstall() {
    if (installing.value === null) return;
    cancelRequested.value = true;
    try {
      await api.mods.cancel();
    } catch {
    }
  }
  async function uninstall(modId, label) {
    if (!await confirmModsGate()) return;
    try {
      const result = await api.mods.uninstall(modId);
      if (result.ok) {
        notify.success(t("mods.notifications.uninstalled", { id: label ?? modId }));
      } else {
        notify.error(localiseFailure(result.reason, result.message));
      }
    } catch {
      notify.error(t("mods.errors.fs-error"));
    }
  }
  function localiseFailure(reason, message) {
    const key = `mods.errors.${reason ?? "fs-error"}`;
    const localised = t(key);
    if (localised !== key) return localised;
    return message ?? t("mods.errors.fs-error");
  }
  function directInstallId(mod) {
    if (mod.parameters.length === 0) return mod.id;
    const base = mod.parameters.find((p) => p.isBase);
    return base ? base.id : null;
  }
  function isModInstalled(mod) {
    const direct = directInstallId(mod);
    if (direct !== null) return installedIds.value.has(direct);
    return mod.parameters.some(
      (p) => p.mods.length === 0 ? installedIds.value.has(p.id) : p.mods.some((s) => installedIds.value.has(s.id))
    );
  }
  return {
    catalog,
    categories,
    installed,
    installedIds,
    progress,
    loading,
    loaded,
    installing,
    aliveGateBusy,
    loadCatalog,
    refreshCatalog,
    refreshInstalled,
    refreshState,
    reactionFor,
    displayLikes,
    toggleReaction,
    enterModsSection,
    leaveModsSection,
    install,
    cancelInstall,
    uninstall,
    directInstallId,
    isModInstalled
  };
});
