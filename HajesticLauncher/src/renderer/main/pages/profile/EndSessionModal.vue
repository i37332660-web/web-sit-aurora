<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { toApiError } from "../../../api/bridgeError";
import UiButton from "../../../components/ui/UiButton.vue";
import UiModalBase from "../../../components/ui/UiModalBase.vue";
import { useProfileErrorMessage } from "../../../composables/useProfileErrorMessage";
import { useNotificationStore } from "../../../stores/notifications";
import { useProfileStore } from "../../../stores/profile";
import { useProjectStore } from "../../../stores/project";

const props = defineProps({
  open: { type: Boolean },
  sessionId: {}
});

const emit = defineEmits(["close"]);

const { t } = useI18n();
const project = useProjectStore();
const profile = useProfileStore();
const notify = useNotificationStore();
const formatError = useProfileErrorMessage();
const busy = ref(false);
const isAll = computed(() => props.sessionId === null);
const title = computed(
  () => isAll.value ? t("profile.endSession.titleAll") : t("profile.endSession.titleOne")
);
const message = computed(
  () => isAll.value ? t("profile.endSession.confirmAll") : t("profile.endSession.confirmOne")
);
async function onSubmit() {
  if (busy.value) return;
  busy.value = true;
  try {
    if (props.sessionId === null) {
      await profile.deleteOtherSessions();
      notify.success(t("profile.endSession.successAll"));
    } else {
      await profile.deleteSession(props.sessionId);
      notify.success(t("profile.endSession.successOne"));
    }
    emit("close");
  } catch (raw) {
    notify.error(formatError(toApiError(raw)) || t("profile.errors.generic"));
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <UiModalBase :open="open" :padding="20" icon="devices" :title="title" :theme="project.current ?? void 0" @close="emit('close')">
    <template #footer>
      <UiButton block="" uppercase="" text-weight="bold" :disabled="busy" @click="emit('close')">
        {{ t("profile.cancel") }}
      </UiButton>
      <UiButton block="" uppercase="" text-weight="bold" :disabled="busy" @click="onSubmit">
        {{ t("profile.endSession.submit") }}
      </UiButton>
    </template>
    <p class="es-text">{{ message }}</p>
  </UiModalBase>
</template>

<style scoped>
.es-text  {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
}
</style>
