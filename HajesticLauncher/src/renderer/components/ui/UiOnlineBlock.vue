<script setup>
import te from "@number-flow/vue";
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { PROJECTS } from "../../../shared/project";
import { formatOptions, locales } from "../../utils/format";
import SVGComponent from "../media/SVGComponent.vue";
import rollTransformTiming from "./UiDownloadStats.vue";
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  theme: {},
  state: {},
  players: {}
});

const { t } = useI18n();
const label = computed(() => {
  if (props.state === "alive") return t("main.onlineBlock.alive");
  if (props.state === "technical") return t("main.game.techWorksOngoing");
  return "";
});
</script>

<template>
  <div :class="['ui-online-block', [state, theme]]">
    <div class="logo">
      <SVGComponent v-for="p in PROJECTS" :key="p" :class="['ob-logo', { 'is-hidden': p !== theme }]" :path="`icons/launcher/logos/${p}.svg`" scope="ASSET" eager="" />
    </div>
    <div class="metadata">
      <Transition name="ob-state" mode="out-in">
        <div :key="state" class="metadata__body">
          <span v-if="label" :key="0" class="metadata__label">{{ label }}</span>
          <div class="metadata__inner">
            <template v-if="state === 'alive'">
            <UiIcon name="user" class="ui-icon" />
            <te class="metadata__value" :format="formatOptions" :locales="locales" :value="players" :transform-timing="rollTransformTiming" :opacity-timing="rollOpacityTiming" />
            </template>
            <template v-else-if="state === 'technical'">
            <UiIcon name="warning" class="ui-icon" />
            <span class="metadata__value">{{ t("main.game.techWorks") }}</span>
            </template>
            <template v-else-if="state === 'unavailable'">
            <UiIcon name="warning" class="ui-icon" />
            <span class="metadata__value">
              {{ t("main.onlineBlock.unavailable") }}
            </span>
            </template>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.ui-online-block  {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 15px;
  height: 73px;
  border-radius: 10px;
  padding: 15px;
  --ob-accent: rgba(var(--majestic-accent-color-rgb), 0.19);
  background-image: linear-gradient(to right, var(--ob-accent), transparent);
  transition: --ob-accent 280ms ease;
}

.ui-online-block.ro  {
  --accent-color: var(--ro-accent-color);
  --ob-accent: rgba(var(--ro-accent-color-rgb), 0.19);
}

.ui-online-block.technical .metadata__inner .ui-icon,
.ui-online-block.unavailable .metadata__inner .ui-icon  {
  fill: var(--accent-color);
}

.ui-online-block .logo  {
  display: grid;
  place-items: center;
  width: 120px;
  flex: 0 0 auto;
}

.ui-online-block .logo .ob-logo  {
  grid-area: 1/1;
  height: 30px;
  transition: opacity 280ms ease;
}

.ui-online-block .logo .ob-logo.is-hidden  {
  opacity: 0;
}

.ui-online-block .logo .ob-logo :deep(svg)  {
  display: block;
  width: auto;
  height: 30px;
}

.ui-online-block .metadata__body  {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ui-online-block .metadata__label  {
  line-height: 24px;
  font-size: 16px;
  color: var(--white-500);
  font-weight: 600;
}

.ui-online-block .metadata__value  {
  line-height: 27px;
  color: white;
  font-size: 18px;
  font-weight: 600;
}

.ui-online-block .metadata__inner  {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 5px;
}

.ui-online-block .metadata__inner .ui-icon  {
  width: 16px;
  height: 16px;
  fill: white;
  flex: 0 0 auto;
}

.ui-online-block .metadata__inner:has(number-flow-vue)  {
  gap: 12px;
  height: 27px;
}

.ui-online-block .metadata__inner number-flow-vue  {
  transform: translateX(-6px);
}

.ob-state-enter-active,
.ob-state-leave-active  {
  transition: opacity 200ms ease;
}

.ob-state-enter-from,
.ob-state-leave-to  {
  opacity: 0;
}
</style>
