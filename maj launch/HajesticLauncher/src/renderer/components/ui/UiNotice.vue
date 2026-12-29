<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../../api/index";
import { useProjectName } from "../../composables/useProjectName";
import ChangeGameDiskModal from "../../main/pages/settings/ChangeGameDiskModal.vue";
import ChangeGtaPathModal from "../../main/pages/settings/ChangeGtaPathModal.vue";
import { useNotificationStore } from "../../stores/notifications";
import { useProjectStore } from "../../stores/project";
import UiButton from "./UiButton.vue";
import UiConfirmModal from "./UiConfirmModal.vue";
import UiSettingRow from "./UiSettingRow.vue";
</script>

<template>
  <div class="ui-notice"><slot /></div>
</template>

<style scoped>
.ui-notice  {
  padding: 14px 15px;
  border-radius: 10px;
  background: linear-gradient(180deg, rgba(var(--game-accent-color-rgb), 0.6) 20%, transparent 100%), var(--bg-secondary-color);
  color: var(--white-700);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
}

.ui-notice :deep(p)  {
  margin: 0 0 10px;
}

.ui-notice :deep(p:last-child)  {
  margin-bottom: 0;
}

.ui-notice :deep(b),
.ui-notice :deep(strong)  {
  color: #fff;
}
</style>
