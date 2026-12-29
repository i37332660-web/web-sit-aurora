import { defineStore } from "pinia";
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../api/index";
import { gbOrUnknown } from "./game";
import { useNotificationStore } from "./notifications";

export const useGameFolderStore = defineStore("gameFolder", () => {
  const api = useMainApi();
  const notify = useNotificationStore();
  const { t } = useI18n();
  const disk = ref(null);
  const folder = ref(null);
  const chosen = ref(false);
  const loaded = ref(false);
  const diskPromptOpen = ref(false);
  let promptResolver = null;
  let pendingPrompt = null;
  const migrateModalOpen = ref(false);
  const migratePlan = ref(null);
  const migrateTarget = ref(null);
  const migrating = ref(false);
  const migrateProgress = ref(null);
  let migrateResolver = null;
  let pendingMigration = null;
  api.gameFolder.onChange((snapshot) => {
    apply(snapshot);
  });
  api.gameFolder.onMigrationProgress((progress) => {
    migrateProgress.value = progress;
  });
  async function load() {
    if (loaded.value) return;
    apply(await api.gameFolder.get());
    loaded.value = true;
  }
  async function setDisk(next) {
    const result = await api.gameFolder.setDisk(next);
    if (result.ok) {
      apply(result.snapshot);
      return { ok: true };
    }
    return { ok: false, reason: result.reason };
  }
  async function ensureChosen() {
    await load();
    if (chosen.value) return true;
    const disks = await api.gameFolder.listInstallableDisks();
    if (disks.length === 0) {
      notify.error(t("settings.advanced.changeDisk.errors.disk-not-found"));
      return false;
    }
    const installed = disks.find((d2) => d2.installed);
    if (installed !== void 0) {
      const result = await setDisk(installed.disk);
      if (!result.ok) {
        notify.error(t(`settings.advanced.changeDisk.errors.${result.reason}`));
        return false;
      }
      return true;
    }
    const suitable = disks.filter((d2) => d2.suitable);
    if (suitable.length === 0) {
      notify.error(t("settings.advanced.changeDisk.errors.not-enough-space"));
      return false;
    }
    const pick = suitable.find((d2) => d2.isSystem) ?? (suitable.length === 1 ? suitable[0] : null);
    if (pick !== null && pick !== void 0) {
      const result = await setDisk(pick.disk);
      if (!result.ok) {
        notify.error(t(`settings.advanced.changeDisk.errors.${result.reason}`));
        return false;
      }
      return true;
    }
    if (pendingPrompt !== null) return pendingPrompt;
    diskPromptOpen.value = true;
    pendingPrompt = new Promise((resolve) => {
      promptResolver = resolve;
    });
    return pendingPrompt;
  }
  function resolveDiskPrompt(ok) {
    diskPromptOpen.value = false;
    const resolve = promptResolver;
    promptResolver = null;
    pendingPrompt = null;
    resolve?.(ok);
  }
  async function requestDiskChange(targetDisk) {
    let plan;
    try {
      plan = await api.gameFolder.migrationPlan(targetDisk);
    } catch {
      notify.error(t("settings.advanced.error"));
      return false;
    }
    if (!plan.filesExist) {
      const result = await setDisk(targetDisk);
      if (!result.ok) {
        notify.error(t(`settings.advanced.changeDisk.errors.${result.reason}`));
        return false;
      }
      notify.success(t("settings.advanced.changeDisk.success", { disk: targetDisk }));
      return true;
    }
    if (pendingMigration !== null) return pendingMigration;
    migratePlan.value = plan;
    migrateTarget.value = targetDisk;
    migrateProgress.value = null;
    migrateModalOpen.value = true;
    pendingMigration = new Promise((resolve) => {
      migrateResolver = resolve;
    });
    return pendingMigration;
  }
  async function confirmMigration() {
    const disk2 = migrateTarget.value;
    if (disk2 === null || migrating.value) return;
    migrating.value = true;
    try {
      const result = await api.gameFolder.migrationStart(disk2);
      if (result.ok) {
        notify.success(t("settings.advanced.changeDisk.migrate.success", { disk: disk2 }));
        settleMigration(true);
        return;
      }
      if (result.reason === "cancelled") {
        notify.warning(t("settings.advanced.changeDisk.migrate.cancelled"));
      } else if (result.reason === "disk-space") {
        notify.error(
          t("settings.advanced.changeDisk.migrate.disk-space", {
            disk: disk2,
            required: gbOrUnknown(result.requiredBytes),
            free: gbOrUnknown(result.freeBytes)
          })
        );
      } else if (result.reason === "dest-not-writable") {
        notify.error(t("settings.advanced.changeDisk.errors.disk-not-writable"));
      } else {
        notify.error(t("settings.advanced.changeDisk.migrate.error"));
      }
      settleMigration(false);
    } catch {
      notify.error(t("settings.advanced.changeDisk.migrate.error"));
      settleMigration(false);
    } finally {
      migrating.value = false;
    }
  }
  function dismissMigration() {
    if (migrating.value) {
      void api.gameFolder.migrationCancel();
      migrating.value = false;
    }
    settleMigration(false);
  }
  function settleMigration(switched) {
    migrateModalOpen.value = false;
    migratePlan.value = null;
    migrateTarget.value = null;
    const resolve = migrateResolver;
    migrateResolver = null;
    pendingMigration = null;
    resolve?.(switched);
  }
  async function resumePendingMigration() {
    try {
      const pending = await api.gameFolder.migrationPending();
      if (pending === null) return;
      migrateTarget.value = pending.toDisk;
      migratePlan.value = null;
      migrateProgress.value = null;
      migrateModalOpen.value = true;
      void confirmMigration();
    } catch {
    }
  }
  function apply(snapshot) {
    disk.value = snapshot.disk;
    folder.value = snapshot.folder;
    chosen.value = snapshot.chosen;
  }
  return {
    disk,
    folder,
    chosen,
    loaded,
    diskPromptOpen,
    migrateModalOpen,
    migratePlan,
    migrateTarget,
    migrating,
    migrateProgress,
    load,
    setDisk,
    ensureChosen,
    resolveDiskPrompt,
    requestDiskChange,
    confirmMigration,
    dismissMigration,
    resumePendingMigration
  };
});
