<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../../../api/index";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiImage from "../../../components/ui/UiImage.vue";
import { useRegion } from "../../../composables/useRegion";
import { useProjectStore } from "../../../stores/project";
import { proxiedImage } from "../../../utils/cdn";
import { videoGuideUrl, youtubeThumbnail } from "../../../utils/videoGuides";

const { t } = useI18n();
const project = useProjectStore();
const api = useMainApi();
const region = useRegion();
const watchUrl = computed(() => videoGuideUrl(project.current, region.value));
const thumbnail = computed(() => {
  const url = youtubeThumbnail(watchUrl.value);
  return url !== "" ? proxiedImage(url) : "";
});
function open() {
  void api.system.openExternal(watchUrl.value);
}
</script>

<template>
  <button type="button" class="guide" @click="open">
    <UiImage v-if="thumbnail" :key="0" class="guide__cover" :src="thumbnail" />
    <div class="guide__scrim" />
    <div class="guide__cta">
      <UiIcon name="playback" class="guide__play" />
      <span class="guide__label">{{ t("main.home.guide.watch") }}</span>
    </div>
    <span class="guide__ring" aria-hidden="true" />
  </button>
</template>

<style scoped>
.guide  {
  position: relative;
  display: block;
  width: 100%;
  flex: 1 1 auto;
  min-height: 0;
  padding: 0;
  border: 1px solid var(--white-100);
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  background-color: var(--bg-secondary-color);
}

.guide__cover  {
  position: absolute;
  inset: 0;
}

.guide__scrim  {
  position: absolute;
  inset: 0;
  background-color: rgba(var(--bg-primary-color-rgb), 0.8);
  transition: background-color 0.2s ease;
}

.guide__cta  {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  pointer-events: none;
}

.guide__play  {
  width: 50px;
  height: 50px;
  min-width: 0;
  min-height: 0;
  fill: var(--white-700);
  transition: fill 0.2s ease, transform 0.2s ease;
}

.guide__label  {
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-700);
}

.guide:hover .guide__scrim  {
  background-color: rgba(var(--bg-primary-color-rgb), 0.4);
}

.guide:hover .guide__play  {
  fill: #fff;
}

.guide:active .guide__play  {
  transform: scale(1.1);
}

.guide__ring  {
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  pointer-events: none;
}

.guide:focus-visible  {
  outline: none;
}

.guide:focus-visible .guide__ring  {
  box-shadow: inset 0 0 0 2px var(--accent-color);
}
</style>
