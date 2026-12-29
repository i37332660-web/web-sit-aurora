<script setup>
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../../../api/index";
import UiButton from "../../../components/ui/UiButton.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiModalBase from "../../../components/ui/UiModalBase.vue";
import { useProjectName } from "../../../composables/useProjectName";
import { useNotificationStore } from "../../../stores/notifications";
import { useProjectStore } from "../../../stores/project";

const props = defineProps({
  open: { type: Boolean }
});

const emit = defineEmits(["close"]);

const { t } = useI18n();
const api = useMainApi();
const notify = useNotificationStore();
const project = useProjectStore();
const currentPath = ref(null);
const busy = ref(false);
const projectName = useProjectName();
const displayedPath = computed(
  () => currentPath.value ?? t("settings.advanced.changeGta.modal.noPath")
);
watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) return;
    void api.gameInstall.get().then((install) => {
      currentPath.value = install?.path ?? null;
    }).catch(() => {
      currentPath.value = null;
    });
  }
);
async function onPickFolder() {
  if (busy.value) return;
  const dir = await api.system.chooseDirectory(currentPath.value ?? void 0);
  if (dir === null) return;
  busy.value = true;
  try {
    const result = await api.gameInstall.setPath({ path: dir, source: "custom" });
    if (result.ok) {
      currentPath.value = dir;
      notify.success(t("settings.advanced.changeGta.success"));
    } else {
      notify.error(t(`settings.advanced.changeGta.errors.${result.reason}`));
    }
  } catch {
    notify.error(t("settings.advanced.error"));
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <UiModalBase :open="open" :title="t('settings.advanced.changeGta.modal.title')" :description="t('settings.advanced.changeGta.modal.description', { project: projectName })" :theme="project.current ?? void 0" @close="emit('close')">
    <template #footer>
      <UiButton block="" uppercase="" text-weight="bold" :disabled="busy" @click="emit('close')">
        {{ t("settings.advanced.changeGta.modal.close") }}
      </UiButton>
    </template>
    <div class="gta-path">
      <span class="gta-path__label">
        {{ t("settings.advanced.changeGta.modal.pathLabel") }}
      </span>
      <button type="button" class="gta-path__field" :disabled="busy" @click="onPickFolder">
        <UiIcon name="disk" class="gta-path__icon" />
        <span class="gta-path__text">{{ displayedPath }}</span>
      </button>
    </div>
  </UiModalBase>
</template>

<style scoped>
.gta-path  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.gta-path__label  {
  font-size: 13px;
  font-weight: 500;
  line-height: 19.5px;
  color: var(--white-500);
}

.gta-path__field  {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 14px 15px;
  background-color: var(--bg-secondary-color);
  border: 1px solid var(--white-100);
  border-radius: 6px;
  cursor: pointer;
  transition: background-color ease 0.2s;
}

.gta-path__field:focus-visible  {
  outline-offset: -3px;
}

.gta-path__field:hover:not(:disabled)  {
  background-color: var(--surface-color);
}

.gta-path__field:disabled  {
  cursor: default;
  opacity: 0.6;
}

.gta-path__icon  {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  fill: var(--white-500);
}

.gta-path__text  {
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: #fff;
}
</style>
