<script setup>
import { computed, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { isInternalChannel } from "../../../shared/env/releaseChannel";
import ImageComponent from "../../components/media/ImageComponent.vue";
import SVGComponent from "../../components/media/SVGComponent.vue";
import UiInfoBlock from "../../components/ui/UiInfoBlock.vue";
import UiLangSelect from "../../components/ui/UiLangSelect.vue";
import { useAppStore } from "../../stores/app";
import { useAuthBackground, useInfoPrompt } from "../composables/useAuthBackground";
import AuthRegionSelect from "./AuthRegionSelect.vue";

const { t } = useI18n();
const info = useInfoPrompt();
const route = useRoute();
const app = useAppStore();
const showRegion = computed(() => app.initialized && isInternalChannel(app.channel));
const { image, logo, captionKey, pickNext } = useAuthBackground();
watch(
  () => route.fullPath,
  () => {
    pickNext();
  }
);
</script>

<template>
  <aside class="promo">
    <Transition name="bg-fade">
      <ImageComponent :key="image" class="promo__bg" :path="image" scope="ASSET" eager="" />
    </Transition>
    <div class="promo__shadow" />
    <div class="promo__controls-scrim" />
    <div class="promo__overlay">
      <UiInfoBlock class="promo__hint" icon="warning" @click="info.show">
        {{ t("auth.info.hintBanner") }}
      </UiInfoBlock>
      <UiLangSelect class="promo__lang" />
      <AuthRegionSelect v-if="showRegion" :key="0" class="promo__region" />
      <Transition name="fade" mode="out-in">
        <div :key="image" class="promo__location">
          <SVGComponent class="promo__logo" :path="logo" scope="ASSET" eager="" />
          <span class="promo__divider" />
          <span class="promo__caption">{{ t(captionKey) }}</span>
        </div>
      </Transition>
    </div>
  </aside>
</template>

<style scoped>
.promo  {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: linear-gradient(270deg, rgba(var(--accent-color-rgb), 0.1) 0%, rgba(var(--accent-color-rgb), 0) 50.48%, rgba(var(--accent-color-rgb), 0.1) 100%), var(--bg-primary-color);
}

.promo__bg  {
  position: absolute;
  inset: 0;
}

.promo__shadow  {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(22, 22, 22, 0) 0.36%, rgba(22, 22, 22, 0.7) 99.64%);
}

.promo__controls-scrim  {
  position: absolute;
  top: 0;
  right: 0;
  width: 360px;
  height: 240px;
  pointer-events: none;
  background: radial-gradient(360px 240px at 100% 0%, rgba(11, 11, 11, 0.55) 0%, rgba(11, 11, 11, 0.48) 55%, rgba(11, 11, 11, 0) 90%);
}

.promo__overlay  {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.promo__hint  {
  position: absolute;
  top: 30px;
  left: 30px;
  width: 335px;
  pointer-events: auto;
}

.promo__lang  {
  position: absolute;
  top: 50px;
  right: 20px;
  pointer-events: auto;
  z-index: 2;
}

.promo__region  {
  position: absolute;
  top: 84px;
  right: 20px;
  pointer-events: auto;
  z-index: 1;
}

.promo__location  {
  position: absolute;
  right: 20px;
  bottom: 20px;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
}

.promo__logo  {
  display: inline-flex;
  height: 30px;
}

.promo__logo :deep(svg)  {
  display: block;
  width: auto;
  height: 30px;
}

.promo__divider  {
  width: 1px;
  height: 15px;
  background: var(--white-200);
}

.promo__caption  {
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-700);
  white-space: nowrap;
}

.bg-fade-enter-active,
.bg-fade-leave-active  {
  transition: opacity 0.5s ease;
}

.bg-fade-enter-from,
.bg-fade-leave-to  {
  opacity: 0;
}

.fade-enter-active,
.fade-leave-active  {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to  {
  opacity: 0;
}
</style>
