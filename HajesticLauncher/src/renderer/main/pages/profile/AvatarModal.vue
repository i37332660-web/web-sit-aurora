<script setup>
import { ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { toApiError } from "../../../api/bridgeError";
import UiButton from "../../../components/ui/UiButton.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiModalBase from "../../../components/ui/UiModalBase.vue";
import { useAvatarErrorMessage } from "../../../composables/useAvatarErrorMessage";
import { useNotificationStore } from "../../../stores/notifications";
import { useProfileStore } from "../../../stores/profile";
import { useProjectStore } from "../../../stores/project";
import AvatarCropper from "./AvatarCropper.vue";

const MAX_FILE_BYTES = 15 * 1024 * 1024;

const props = defineProps({
  open: { type: Boolean }
});

const emit = defineEmits(["close"]);

const { t } = useI18n();
const profile = useProfileStore();
const project = useProjectStore();
const avatarError = useAvatarErrorMessage();
const notify = useNotificationStore();
const step = ref("select");
const fileSrc = ref(null);
const saving = ref(false);
const fileInput = ref(null);
const cropperRef = ref(null);
watch(
  () => props.open,
  (visible) => {
    if (visible) reset();
  }
);
function reset() {
  step.value = "select";
  saving.value = false;
  fileSrc.value = null;
}
function pickFile() {
  fileInput.value?.click();
}
function onFile(e2) {
  const input = e2.target;
  const file = input.files?.[0];
  input.value = "";
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    notify.error(t("profile.avatar.errors.type"));
    return;
  }
  if (file.size > MAX_FILE_BYTES) {
    notify.error(t("profile.avatar.errors.size"));
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result !== "string") return;
    fileSrc.value = reader.result;
    step.value = "crop";
  };
  reader.onerror = () => {
    notify.error(t("profile.avatar.errors.upload"));
  };
  reader.readAsDataURL(file);
}
async function save() {
  if (saving.value) return;
  const image = cropperRef.value?.toWebp();
  if (!image) {
    notify.error(t("profile.avatar.errors.upload"));
    return;
  }
  saving.value = true;
  try {
    await profile.uploadAvatar(image);
    notify.success(t("profile.avatar.success"));
    emit("close");
  } catch (err) {
    const message = avatarError(toApiError(err));
    if (message) notify.error(message);
  } finally {
    saving.value = false;
  }
}
function close() {
  if (saving.value) return;
  emit("close");
}
</script>

<template>
  <UiModalBase :open="open" :step="step" :width="step === 'select' ? 500 : 392" :padding="20" :title="t(step === 'select' ? 'profile.avatar.select.title' : 'profile.avatar.crop.title')" :description="step === 'select' ? t('profile.avatar.select.desc') : ''" :theme="project.current ?? void 0" :close-on-backdrop="!saving" @close="close">
    <template #footer>
      <UiButton v-if="step === 'select'" :key="0" block="" uppercase="" text-weight="bold" @click="close">
        {{ t("common.buttons.cancel") }}
      </UiButton>
      <template v-else>
      <UiButton block="" uppercase="" text-weight="bold" :disabled="saving" @click="step = 'select'">
        {{ t("common.buttons.back") }}
      </UiButton>
      <UiButton block="" uppercase="" text-weight="bold" variant="primary" :loading="saving" @click="save">
        {{ t("common.buttons.save") }}
      </UiButton>
      </template>
    </template>
    <button v-if="step === 'select'" :key="0" type="button" class="dropzone" @click="pickFile">
      <UiIcon name="image" class="dropzone__icon" />
      <span class="dropzone__label">{{ t("profile.avatar.select.upload") }}</span>
    </button>
    <AvatarCropper v-else :key="1" ref="cropperRef" :src="fileSrc ?? ''" />
    <input ref="fileInput" type="file" accept="image/*" class="file-input" @change="onFile" />
  </UiModalBase>
</template>

<style scoped>
.dropzone  {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  height: 130px;
  border: 1px dashed var(--white-100);
  border-radius: 10px;
  background: var(--bg-secondary-color);
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.dropzone:hover  {
  background: var(--surface-color);
  border-color: var(--white-300);
}

.dropzone__icon  {
  width: 24px;
  height: 24px;
  fill: var(--white-500);
}

.dropzone__label  {
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
}

.file-input  {
  display: none;
}
</style>
