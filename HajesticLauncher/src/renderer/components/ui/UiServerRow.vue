<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { serverColor } from "../../utils/serverColor";
import SVGComponent from "../media/SVGComponent.vue";
import UiIcon from "./UiIcon.vue";
import UiTag from "./UiTag.vue";

const props = defineProps({
  server: {},
  variant: { default: "default" },
  playable: { type: Boolean, default: true }
});

const emit = defineEmits(["play"]);

const { t } = useI18n();
function onPlay() {
  if (!props.playable) return;
  emit("play", props.server);
}
const slug = computed(() => props.server.name.toLowerCase().split(" ").join("_"));
const iconPath = computed(
  () => props.server.isTest ? null : `icons/launcher/server-icons/${slug.value}.svg`
);
const iconStyle = computed(() => {
  const c = serverColor(slug.value);
  return c !== void 0 ? { "--server-color": c } : {};
});
const bpPercent = computed(() => {
  const m2 = props.server.seasonPassMultiplier;
  if (m2 === void 0 || m2 <= 1) return null;
  const percent = Math.round((m2 - 1) * 100);
  return percent > 0 ? percent : null;
});
const bpMultiplier = computed(
  () => bpPercent.value === null ? null : (100 + bpPercent.value) / 100
);
</script>

<template>
  <div :class="['ui-server-row', [ `is-${server.status}`, { 'is-recommended': variant === 'recommended', 'is-playable': playable } ]]" :style="iconStyle" @click="onPlay">
    <span class="status" aria-hidden>
      <span class="status__halo" />
      <span class="status__core" />
    </span>
    <svg v-if="/^(berlin|берлин)(?:$|[\s_-])/i.test(server.name)" class="server-icon aurora-server-icon" viewBox="0 0 32 32" aria-label="Aurora">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#101e30" stroke="#68d5ff" stroke-opacity=".65"/>
      <path d="M5 25 13 6h6l8 19h-6l-2-5h-7l-2 5Zm9-10h4l-2-6Z" fill="#68d5ff" fill-rule="evenodd"/>
      <path d="M7 28h18" stroke="#9b8cff" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
    <SVGComponent v-else-if="iconPath" :key="0" class="server-icon" :path="iconPath" scope="ASSET" />
    <span class="name">{{ /^(berlin|берлин)(?:$|[\s_-])/i.test(server.name) ? "RU 1" : server.name }}</span>
    <span v-if="bpMultiplier !== null" :key="1" class="bp">
      <span class="bp__label">{{ "X" + bpMultiplier }}</span>
      <UiIcon name="bp-multiplier" class="bp__icon" />
      <span class="bp__tip" role="tooltip">
        {{ t("main.home.seasonPassTooltip", { value: bpPercent }) }}
      </span>
    </span>
    <UiTag v-if="server.isTest" :key="2" size="tiny" class="badge-test">TEST</UiTag>
    <span v-if="server.status === 'tech-works'" :key="3" class="tw">
      <UiIcon name="warning" class="tw__icon" />
      <span class="tw__tip" role="tooltip">
        {{ t("main.home.techWorksTooltip") }}
      </span>
    </span>
    <button type="button" :class="['play', { 'is-disabled': !playable }]" :disabled="!playable" @click.stop="onPlay">
      {{ t("main.nav.play") }}
    </button>
  </div>
</template>

<style scoped>
.ui-server-row  {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 45px;
  padding: 0 8px 0 12px;
  background-color: var(--bg-secondary-color);
  border-radius: 6px;
}

.ui-server-row.is-recommended  {
  box-shadow: inset 2px 0 0 var(--accent-color);
}

.ui-server-row.is-playable  {
  cursor: pointer;
}

.ui-server-row .status  {
  position: relative;
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
}

.ui-server-row .status__halo  {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: var(--status-halo);
  box-shadow: 0 0 8px 1px var(--status-glow);
}

.ui-server-row .status__core  {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--status-core);
}

.ui-server-row.is-online  {
  --status-core: #59de71;
  --status-halo: rgba(89, 222, 113, 0.5);
  --status-glow: rgba(89, 222, 113, 0.4);
}

.ui-server-row.is-offline  {
  --status-core: #ff4141;
  --status-halo: rgba(255, 65, 65, 0.5);
  --status-glow: rgba(255, 65, 65, 0.4);
}

.ui-server-row.is-tech-works  {
  --status-core: #ffd600;
  --status-halo: rgba(255, 214, 0, 0.5);
  --status-glow: rgba(255, 214, 0, 0.4);
}

.ui-server-row  {
  transition: background-color 0.15s ease;
}

.ui-server-row:hover  {
  background-color: var(--surface-color);
}

.ui-server-row:hover .play:not(.is-disabled)  {
  background-color: var(--accent-color);
}

.ui-server-row .server-icon  {
  flex: 0 0 auto;
  width: 22px;
  height: 22px;
}

.ui-server-row .server-icon :deep(svg)  {
  display: block;
  width: 100%;
  height: 100%;
  color: var(--server-color, currentColor);
}

.ui-server-row .name  {
  flex: 1;
  min-width: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-server-row .bp  {
  position: relative;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 18px;
  padding: 0 5px;
  border-radius: 5px;
  background-color: #7545ad;
}

.ui-server-row .bp__label  {
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  color: #fff;
}

.ui-server-row .bp__icon  {
  width: 12px;
  height: 12px;
}

.ui-server-row .badge-test  {
  flex: 0 0 auto;
}

.ui-server-row .tw  {
  position: relative;
  flex: 0 0 auto;
  display: flex;
  align-items: center;
}

.ui-server-row .tw__icon  {
  width: 18px;
  height: 18px;
  fill: #ffd600;
}

.ui-server-row .tw__tip,
.ui-server-row .bp__tip  {
  position: absolute;
  bottom: calc(100% + 8px);
  right: -8px;
  z-index: 20;
  padding: 8px 12px;
  background-color: var(--bg-primary-color);
  border: 1px solid var(--white-100);
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  line-height: 19.5px;
  color: #fff;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
}

.ui-server-row .bp__tip  {
  white-space: normal;
  width: max-content;
  max-width: 260px;
}

.ui-server-row .tw:hover .tw__tip,
.ui-server-row .bp:hover .bp__tip  {
  opacity: 1;
}

.ui-server-row .play  {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 29px;
  padding: 0 12px;
  border: 0;
  border-radius: 6px;
  background-color: var(--surface-color);
  color: #fff;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.ui-server-row .play:hover:not(.is-disabled)  {
  background-color: var(--accent-color);
}

.ui-server-row .play.is-disabled  {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
