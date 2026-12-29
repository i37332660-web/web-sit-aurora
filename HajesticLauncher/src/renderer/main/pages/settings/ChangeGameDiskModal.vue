<script setup>
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../../../api/index";
import UiButton from "../../../components/ui/UiButton.vue";
import UiDropdown from "../../../components/ui/UiDropdown.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiModalBase from "../../../components/ui/UiModalBase.vue";
import { useGameFolderStore } from "../../../stores/gameFolder";
import { useNotificationStore } from "../../../stores/notifications";
import { useProjectStore } from "../../../stores/project";
import { formatGb } from "../../../utils/format";

const props = defineProps({
  open: { type: Boolean },
  firstChoice: { type: Boolean, default: false }
});

const emit = defineEmits(["close", "changed"]);

const { t } = useI18n();
const api = useMainApi();
const notify = useNotificationStore();
const project = useProjectStore();
const gameFolder = useGameFolderStore();
const disks = ref([]);
const selectedIndex = ref(null);
const busy = ref(false);
const diskItems = computed(
  () => disks.value.map((d2) => ({
    text: d2.freeBytes === null ? t("settings.advanced.changeDisk.modal.diskItem", { disk: d2.disk }) : t("settings.advanced.changeDisk.modal.diskItemFree", {
      disk: d2.disk,
      free: formatGb(d2.freeBytes)
    })
  }))
);
const selectedInstall = computed(
  () => selectedIndex.value === null ? null : disks.value[selectedIndex.value] ?? null
);
const selectedUnsuitable = computed(() => selectedInstall.value?.suitable === false);
const canChange = computed(() => {
  const sel = selectedInstall.value;
  if (busy.value || !sel?.suitable) return false;
  return props.firstChoice || sel.disk !== gameFolder.disk;
});
const hint = computed(() => {
  const sel = selectedInstall.value;
  if (sel !== null && !sel.suitable) {
    return t("settings.advanced.changeDisk.modal.notEnoughSpace", { disk: sel.disk });
  }
  return t("settings.advanced.changeDisk.modal.required");
});
const primaryLabel = computed(
  () => props.firstChoice ? t("settings.advanced.changeDisk.modal.continue") : t("settings.advanced.changeDisk.modal.change")
);
watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) return;
    void (async () => {
      try {
        await gameFolder.load();
        const list = await api.gameFolder.listInstallableDisks();
        disks.value = list;
        selectedIndex.value = pickInitialIndex(list);
      } catch {
        notify.error(t("settings.advanced.error"));
      }
    })();
  }
);
function pickInitialIndex(list) {
  if (props.firstChoice) {
    const suitable = list.filter((d2) => d2.suitable);
    const best = suitable.find((d2) => d2.isSystem) ?? [...suitable].sort((a, b2) => (b2.freeBytes ?? 0) - (a.freeBytes ?? 0))[0];
    return best === void 0 ? null : list.indexOf(best);
  }
  const current = gameFolder.disk;
  const idx = current === null ? -1 : list.findIndex((d2) => d2.disk === current);
  return idx >= 0 ? idx : null;
}
async function onChange() {
  const disk = selectedInstall.value?.disk ?? null;
  if (disk === null || busy.value) return;
  busy.value = true;
  try {
    const switched = await gameFolder.requestDiskChange(disk);
    if (switched) {
      emit("changed");
      emit("close");
    }
  } catch {
    notify.error(t("settings.advanced.error"));
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <UiModalBase :open="open && !gameFolder.migrateModalOpen" :title="t('settings.advanced.changeDisk.modal.title')" :description="t('settings.advanced.changeDisk.modal.description')" :theme="project.current ?? void 0" overflow="visible" @close="emit('close')">
    <template #footer>
      <UiButton block="" uppercase="" text-weight="bold" :disabled="busy" @click="emit('close')">
        {{ t("settings.advanced.changeDisk.modal.close") }}
      </UiButton>
      <UiButton block="" uppercase="" text-weight="bold" variant="primary" :disabled="!canChange" :loading="busy" @click="onChange">
        {{ primaryLabel }}
      </UiButton>
    </template>
    <div class="disk-pick">
      <UiDropdown :items="diskItems" :placeholder="t('settings.advanced.changeDisk.modal.title')" v-model="selectedIndex">
        <template #prefixIcon>
          <UiIcon name="disk" class="disk-icon" />
        </template>
      </UiDropdown>
      <span :class="['disk-pick__required', { 'disk-pick__required--warn': selectedUnsuitable }]">
        {{ hint }}
      </span>
    </div>
  </UiModalBase>
</template>

<style scoped>
.disk-pick  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.disk-pick .ui-dropdown  {
  min-width: 0;
  width: 100%;
}

.disk-pick__required  {
  font-size: 13px;
  font-weight: 500;
  line-height: 19.5px;
  color: var(--white-500);
}

.disk-pick__required--warn  {
  color: #fca5a5;
}

.disk-icon  {
  width: 100%;
  height: 100%;
}
</style>
