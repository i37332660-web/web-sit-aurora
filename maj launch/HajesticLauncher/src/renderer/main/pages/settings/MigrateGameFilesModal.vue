<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import UiButton from "../../../components/ui/UiButton.vue";
import UiDownloadStats from "../../../components/ui/UiDownloadStats.vue";
import UiModalBase from "../../../components/ui/UiModalBase.vue";
import UiProgressBar from "../../../components/ui/UiProgressBar.vue";
import { useGameFolderStore } from "../../../stores/gameFolder";
import { useProjectStore } from "../../../stores/project";
import { formatGb } from "../../../utils/format";

const { t } = useI18n();
const project = useProjectStore();
const gameFolder = useGameFolderStore();
const progress = computed(() => gameFolder.migrateProgress);
const offerText = computed(() => {
  const plan = gameFolder.migratePlan;
  const to = gameFolder.migrateTarget;
  if (plan === null || to === null) return "";
  return t("settings.advanced.changeDisk.migrate.offerText", {
    fromDisk: gameFolder.disk ?? "",
    toDisk: to,
    size: formatGb(plan.totalBytes)
  });
});
const fits = computed(() => gameFolder.migratePlan?.fits ?? true);
const freeText = computed(() => {
  const plan = gameFolder.migratePlan;
  const to = gameFolder.migrateTarget;
  if (plan === null || to === null || plan.freeBytes === null) return "";
  return t("settings.advanced.changeDisk.migrate.freeSpace", {
    disk: to,
    free: formatGb(plan.freeBytes)
  });
});
</script>

<template>
  <UiModalBase :open="gameFolder.migrateModalOpen" :title="t('settings.advanced.changeDisk.migrate.title')" :step="gameFolder.migrating ? 'progress' : 'offer'" :close-on-backdrop="!gameFolder.migrating" :theme="project.current ?? void 0" @close="gameFolder.dismissMigration()">
    <template #footer>
      <template v-if="!gameFolder.migrating">
      <UiButton block="" uppercase="" text-weight="bold" @click="gameFolder.dismissMigration()">
        {{ t("settings.advanced.changeDisk.migrate.cancel") }}
      </UiButton>
      <UiButton block="" uppercase="" variant="primary" text-weight="bold" :disabled="!fits" @click="gameFolder.confirmMigration()">
        {{ t("settings.advanced.changeDisk.migrate.confirm") }}
      </UiButton>
      </template>
      <UiButton v-else :key="1" block="" uppercase="" text-weight="bold" @click="gameFolder.dismissMigration()">
        {{ t("settings.advanced.changeDisk.migrate.cancel") }}
      </UiButton>
    </template>
    <div v-if="!gameFolder.migrating" :key="0" class="migrate">
      <p class="migrate__text">{{ offerText }}</p>
      <p v-if="freeText" :key="0" :class="['migrate__free', { 'migrate__free--low': !fits }]">
        {{ freeText }}
      </p>
    </div>
    <div v-else :key="1" class="migrate migrate--progress">
      <p class="migrate__text">
        {{ t("settings.advanced.changeDisk.migrate.progressText") }}
      </p>
      <UiProgressBar :fraction="progress?.fraction ?? null" />
      <UiDownloadStats v-if="progress" :key="0" :downloaded="progress.copiedBytes" :total="progress.totalBytes" :speed="progress.bytesPerSecond" />
    </div>
  </UiModalBase>
</template>

<style scoped>
.migrate  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.migrate--progress  {
  gap: 15px;
}

.migrate__text  {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
}

.migrate__free  {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 19.5px;
  color: var(--white-500);
}

.migrate__free--low  {
  color: var(--accent-color);
}
</style>
