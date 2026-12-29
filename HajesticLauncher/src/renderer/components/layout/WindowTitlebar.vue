<script setup>
import { useI18n } from "vue-i18n";
import { useWindowControls } from "../../composables/useWindowControls";
import { useAppStore } from "../../stores/app";
import UiWindowButton from "../ui/UiWindowButton.vue";

const props = defineProps({
  api: {}
});

const { t } = useI18n();
const appStore = useAppStore();
const { minimize, close, toggleMaximize, canMaximize } = useWindowControls(props.api);
</script>

<template>
  <header class="titlebar">
    <div class="drag" />
    <div class="actions">
      <span v-if="appStore.version" :key="0" class="version">{{ "v. " + appStore.version }}</span>
      <UiWindowButton icon="minimize" type="button" :title="t('common.buttons.minimize')" @click="minimize" />
      <UiWindowButton v-if="canMaximize" :key="1" icon="maximize" type="button" :title="t('common.buttons.maximize')" @click="toggleMaximize" />
      <UiWindowButton icon="close" type="button" accent-color="#e7182a" :title="t('common.buttons.close')" @click="close" />
    </div>
  </header>
</template>

<style scoped>
.titlebar  {
  display: flex;
  height: 36px;
  flex-shrink: 0;
  background: transparent;
  z-index: 1100;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
}

.drag  {
  flex: 1;
  -webkit-app-region: drag;
}

.actions  {
  display: flex;
  align-items: flex-start;
  -webkit-app-region: no-drag;
}

.version  {
  display: flex;
  align-items: center;
  height: 36px;
  margin-right: 10px;
  color: var(--white-500);
  text-align: right;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  user-select: none;
}
</style>
