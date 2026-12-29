<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import UiIcon from "./UiIcon.vue";
import UiIconButton from "./UiIconButton.vue";
import UiImage from "./UiImage.vue";
import UiTag from "./UiTag.vue";

const props = defineProps({
  preview: {},
  kind: {},
  displayType: {},
  showZoom: { type: Boolean },
  tag: {},
  selected: { type: Boolean }
});

const { t } = useI18n();
const mediaClass = computed(() => props.kind === "image" ? "image" : "video");
const showVideoBadge = computed(() => props.kind !== "image" && props.displayType === "default");
</script>

<template>
  <button type="button" :class="['ui-media-block', [mediaClass, displayType, { selected: selected }]]">
    <video v-if="kind === 'video'" :key="0" :src="preview" class="preview" preload="metadata" muted="" playsinline="" />
    <UiImage v-else :key="1" :src="preview" class="preview" />
    <UiTag v-if="showVideoBadge" :key="2">{{ t("common.media.video") }}</UiTag>
    <UiTag v-else-if="tag" :key="3">{{ tag }}</UiTag>
    <UiIconButton v-if="showZoom && displayType === 'default' && kind === 'image'" :key="4" icon="search" class="zoom" />
    <UiIcon v-if="kind !== 'image'" :key="5" name="playback" class="playback-icon" />
    <span class="focus-ring" aria-hidden="true" />
  </button>
</template>

<style scoped>
.ui-media-block  {
  border-radius: 8px;
  border: 1px solid var(--white-100);
  overflow: hidden;
  width: 223px;
  height: 180px;
  position: relative;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  transition: border-color 0.2s ease;
}

.ui-media-block:focus-visible  {
  outline: none;
}

.ui-media-block:focus-visible .focus-ring  {
  box-shadow: inset 0 0 0 2px var(--accent-color);
}

.ui-media-block .focus-ring  {
  position: absolute;
  inset: 0;
  z-index: 5;
  border-radius: inherit;
  pointer-events: none;
}

.ui-media-block.compact  {
  width: 130px;
  height: 80px;
  border-color: transparent;
}

.ui-media-block.compact .playback-icon  {
  width: 30px;
  height: 30px;
}

.ui-media-block.compact::before  {
  background-color: rgba(0, 0, 0, 0.7);
  opacity: 1;
}

.ui-media-block.compact::after  {
  display: none;
}

.ui-media-block.compact:hover::before  {
  opacity: 0;
}

.ui-media-block.compact:active  {
  border-color: var(--accent-color);
}

.ui-media-block.selected  {
  border-color: var(--accent-color);
}

.ui-media-block.selected::before  {
  opacity: 0;
}

.ui-media-block::before  {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(var(--bg-primary-color-rgb), 0.6);
  opacity: 0;
  z-index: 1;
  transition: opacity 0.2s ease;
}

.ui-media-block::after  {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.2s ease;
  background: linear-gradient(180deg, rgba(121, 23, 53, 0) 0.36%, rgba(var(--accent-color-rgb), 0.6) 79.79%);
}

.ui-media-block:hover::after  {
  opacity: 1;
}

.ui-media-block:hover .zoom  {
  background-color: var(--accent-color);
}

.ui-media-block.video::before  {
  opacity: 1;
}

.ui-media-block.video:hover .playback-icon  {
  fill: white;
}

.ui-media-block.video:active .playback-icon  {
  transform: scale(1.1);
}

.ui-media-block .playback-icon  {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 50px;
  height: 50px;
  fill: var(--white-700);
  z-index: 3;
  transition: 0.2s ease;
  transition-property: fill, transform;
}

.ui-media-block .preview  {
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.ui-media-block video.preview  {
  object-fit: cover;
  background-color: var(--bg-secondary-color);
}

.ui-media-block .ui-tag  {
  position: absolute;
  left: 10px;
  top: 10px;
  padding: 4.5px 10px;
  font-weight: 600;
  z-index: 3;
}

.ui-media-block .zoom  {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 3;
  pointer-events: none;
}
</style>
