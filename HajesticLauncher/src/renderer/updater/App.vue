<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useUpdaterApi } from "../api/index";
import ImageComponent from "../components/media/ImageComponent.vue";
import SVGComponent from "../components/media/SVGComponent.vue";
import UiDownloadStats from "../components/ui/UiDownloadStats.vue";
import UiProgressBar from "../components/ui/UiProgressBar.vue";
import UiSpinner from "../components/ui/UiSpinner.vue";
import { availableLocaleCodes, setLocale } from "../i18n/index";
import { useSettingsStore } from "../stores/settings";

const { t } = useI18n();
const api = useUpdaterApi();
const settings = useSettingsStore();
const state = ref({ kind: "idle" });
const isDownloadPhase = computed(
  () => state.value.kind === "downloading" || state.value.kind === "downloaded"
);
const fraction = computed(() => {
  const s = state.value;
  if (s.kind === "downloading") return s.percent / 100;
  if (s.kind === "downloaded") return 1;
  return null;
});
const downloadStats = ref(
  null
);
watch(state, (s) => {
  if (s.kind === "downloading") {
    downloadStats.value = {
      transferred: s.transferred,
      total: s.total,
      bytesPerSecond: s.bytesPerSecond
    };
  } else if (s.kind === "downloaded" && downloadStats.value) {
    downloadStats.value = { ...downloadStats.value, transferred: downloadStats.value.total };
  }
});
let unsubscribe = null;
onMounted(async () => {
  let gotEvent = false;
  unsubscribe = api.updater.onState((s) => {
    gotEvent = true;
    state.value = s;
  });
  try {
    await settings.load(api.storage);
  } catch (err) {
    console.error("settings load failed", err);
  }
  if (availableLocaleCodes.has(settings.locale)) void setLocale(settings.locale);
  try {
    const snap = await api.updater.getState();
    if (!gotEvent) state.value = snap;
  } catch (err) {
    console.error("updater.getState failed", err);
  }
});
onBeforeUnmount(() => {
  unsubscribe?.();
});
</script>

<template>
  <div class="updater">
    <ImageComponent class="updater__bg" path="img/launcher/updater_2.webp" scope="ASSET" eager="" />
    <SVGComponent class="updater__logo" path="icons/launcher/logos/launcher/logo-inline.svg" scope="ASSET" eager="" />
    <div class="updater__panel">
      <Transition name="updater-fade">
        <div v-if="!isDownloadPhase" :key="'check'" class="updater__check">
          <UiSpinner :size="16" />
          <span class="updater__check-text">{{ t("updater.checking") }}</span>
        </div>
        <div v-else :key="'download'" class="updater__download">
          <span class="updater__download-title">{{ t("updater.downloading") }}</span>
          <UiProgressBar :fraction="fraction" />
          <UiDownloadStats v-if="downloadStats" :key="0" :downloaded="downloadStats.transferred" :total="downloadStats.total" :speed="downloadStats.bytesPerSecond" />
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.updater  {
  position: relative;
  height: 100vh;
  width: 100vw;
  box-sizing: border-box;
  overflow: hidden;
  background: linear-gradient(270deg, rgba(var(--accent-color-rgb), 0.1) 0%, rgba(var(--accent-color-rgb), 0) 50.48%, rgba(var(--accent-color-rgb), 0.1) 100%), var(--bg-primary-color);
  border: 1px solid rgba(255, 255, 255, 0.1);
  -webkit-app-region: drag;
  user-select: none;
}

.updater__bg  {
  position: absolute;
  inset: 0;
}

.updater__logo  {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  height: 50px;
  margin: 25px 30px 0 30px;
  cursor: pointer;
}

.updater__logo :deep(.svg-content)  {
  display: flex;
}

.updater__logo :deep(svg)  {
  display: block;
  width: 100%;
  height: 100%;
}

.updater__panel  {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 31px;
  display: grid;
  justify-items: center;
  align-items: end;
}

.updater__panel > :deep(*)  {
  grid-column: 1;
  grid-row: 1;
}

.updater__check  {
  display: flex;
  align-items: center;
  gap: 5px;
}

.updater__check-text  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
}

.updater__download  {
  width: 242px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.updater__download-title  {
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
}

.updater-fade-enter-active,
.updater-fade-leave-active  {
  transition: opacity 0.3s ease;
}

.updater-fade-enter-from,
.updater-fade-leave-to  {
  opacity: 0;
}
</style>
