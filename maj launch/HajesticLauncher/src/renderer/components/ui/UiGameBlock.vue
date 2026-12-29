<script setup>
import te from "@number-flow/vue";
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { formatOptions, locales } from "../../utils/format";
import ImageComponent from "../media/ImageComponent.vue";
import SVGComponent from "../media/SVGComponent.vue";
import UiBadge from "./UiBadge.vue";
import UiButton from "./UiButton.vue";
import rollTransformTiming from "./UiDownloadStats.vue";
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  project: {},
  online: {},
  status: {},
  badge: {},
  badgeTone: {},
  disabled: { type: Boolean }
});

const { t } = useI18n();
const styles = computed(() => ({
  "--game-accent-color": `var(--${props.project}-game-accent-color)`,
  "--accent-color": `var(--${props.project}-accent-color)`
}));
const hasOnline = computed(() => props.online !== null && props.online !== void 0);
function onKeyActivate(e2) {
  e2.currentTarget.click();
}
</script>

<template>
  <div :class="['ui-game-block', { disabled: disabled }]" :style="styles" :tabindex="disabled ? -1 : 0" role="button" @keydown="[ withKeys(withModifiers(onKeyActivate, ['prevent']), ['enter']), withKeys(withModifiers(onKeyActivate, ['prevent']), ['space']) ]">
    <ImageComponent class="project-image" :path="`img/launcher/projects/games/${project}.webp`" />
    <UiBadge v-if="badge" :key="0" class="card-badge" :tone="badgeTone ?? 'success'" :label="badge" />
    <div class="project-info">
      <div :class="['logo-container', project]">
        <SVGComponent class="project-logo" :path="`icons/launcher/logos/inline/${project}.svg`" />
      </div>
      <span v-if="status !== 'tech-works'" :key="0" class="playing-now">{{ t("main.game.playingNow") }}</span>
      <div v-if="status === 'tech-works'" :key="1" class="tech-works">
        <UiIcon name="warning" />
        <span>{{ t("main.game.techWorks") }}</span>
      </div>
      <div v-else :key="2" class="current-players">
        <UiIcon name="user" />
        <te v-if="hasOnline" :key="0" class="current-players__value" :value="props.online ?? 0" :format="formatOptions" :locales="locales" :transform-timing="rollTransformTiming" :opacity-timing="rollOpacityTiming" />
        <span v-else :key="1" class="current-players__value">—</span>
      </div>
    </div>
    <div class="button-container">
      <UiButton>
        <UiIcon name="gamepad" />
        <span>{{ t("main.nav.play") }}</span>
      </UiButton>
    </div>
  </div>
</template>

<style scoped>
.ui-game-block  {
  width: 320px;
  height: 412px;
  border-radius: 10px;
  border: 1px solid var(--white-100);
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.ui-game-block:focus-visible  {
  outline: 2px solid var(--accent-color);
  outline-offset: 2px;
}

.ui-game-block::before  {
  content: "";
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, var(--bg-primary-color), transparent);
  opacity: 1;
  z-index: 2;
  transition: opacity 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

.ui-game-block::after  {
  content: "";
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, transparent 0.36%, var(--game-accent-color) 80%);
  opacity: 0;
  z-index: 2;
  transition: opacity 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

.ui-game-block .project-image  {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.ui-game-block .card-badge  {
  position: absolute;
  top: 17px;
  left: 17px;
  z-index: 6;
}

.ui-game-block:not(.disabled):hover .project-image  {
  transform: scale(1.05);
}

.ui-game-block:not(.disabled):hover::before  {
  opacity: 0;
}

.ui-game-block:not(.disabled):hover::after  {
  opacity: 1;
}

.ui-game-block:not(.disabled):hover .project-info  {
  transform: translateY(-60px);
}

.ui-game-block:not(.disabled):hover .button-container  {
  transform: translateY(0);
  opacity: 1;
  visibility: visible;
  transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 280ms cubic-bezier(0.16, 1, 0.3, 1), visibility 0s;
}

.ui-game-block.disabled  {
  cursor: default;
}

.ui-game-block.disabled .project-image  {
  filter: grayscale(0.5);
  opacity: 0.7;
}

.ui-game-block.disabled .button-container  {
  display: none;
}

.ui-game-block .project-info  {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  z-index: 5;
  position: absolute;
  bottom: 30px;
  width: 100%;
  transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.ui-game-block .project-info .logo-container  {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  width: 100%;
}

.ui-game-block .project-info .logo-container .project-logo  {
  width: 100%;
  height: 100%;
}

.ui-game-block .project-info .logo-container .project-logo :deep(svg)  {
  width: 100%;
  height: 100%;
}

.ui-game-block .project-info .playing-now  {
  line-height: 24px;
  color: var(--white-500);
  font-size: 16px;
  font-weight: 500;
}

.ui-game-block .project-info .tech-works  {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 56px;
  gap: 5px;
}

.ui-game-block .project-info .tech-works .ui-icon  {
  width: 16px;
  height: 16px;
  fill: #ff6467;
  display: flex;
}

.ui-game-block .project-info .tech-works span  {
  line-height: 27px;
  color: white;
  font-size: 16px;
  font-weight: 500;
}

.ui-game-block .project-info .current-players  {
  display: flex;
  align-items: center;
  height: 27px;
  gap: 5px;
}

.ui-game-block .project-info .current-players .ui-icon  {
  width: 16px;
  height: 16px;
  fill: white;
  display: flex;
}

.ui-game-block .project-info .current-players .current-players__value  {
  line-height: 27px;
  color: white;
  font-size: 18px;
  font-weight: 500;
}

.ui-game-block .button-container  {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 20px;
  z-index: 5;
  padding: 0 20px;
  transform: translateY(120%);
  opacity: 0;
  visibility: hidden;
  transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 280ms cubic-bezier(0.16, 1, 0.3, 1), visibility 0s 280ms;
  will-change: transform;
}

.ui-game-block .button-container :deep(.ui-button)  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  text-transform: uppercase;
  background-color: var(--accent-color);
}

.ui-game-block .button-container :deep(.ui-button .label)  {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.ui-game-block .button-container :deep(.ui-button .ui-icon)  {
  width: 20px;
  height: 20px;
  fill: white;
}

.ui-game-block .button-container :deep(.ui-button .ui-icon svg)  {
  display: block;
  width: 100%;
  height: 100%;
}

.ui-game-block .button-container :deep(.ui-button span)  {
  line-height: 21px;
  text-transform: uppercase;
  font-size: 14px;
  font-weight: 500;
}
</style>
