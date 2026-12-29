<script setup>
import te from "@number-flow/vue";
import D from "number-flow";
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { formatDownloadProgressPair, splitBytes } from "../../utils/format";

const rollTransformTiming = {
  ...D.defaultProps.transformTiming,
  duration: 450
};

const rollOpacityTiming = {
  ...D.defaultProps.opacityTiming,
  duration: 225
};

const SPEED_REFRESH_MS = 1500;

const props = defineProps({
  downloaded: {},
  total: {},
  speed: {},
  verifying: { type: Boolean }
});

const { t } = useI18n();
const progressPair = computed(() => formatDownloadProgressPair(props.downloaded, props.total));
const downloadedParts = computed(() => progressPair.value.downloaded);
const totalParts = computed(() => progressPair.value.total);
const downloadedUnitLabel = computed(() => downloadedParts.value.unit);
const totalUnitLabel = computed(() => totalParts.value.unit);
const displaySpeed = ref(0);
let sampleSum = 0;
let sampleCount = 0;
let lastShownAt = 0;
watch(
  () => props.speed,
  (raw) => {
    if (displaySpeed.value === 0 && raw > 0) {
      displaySpeed.value = raw;
      lastShownAt = Date.now();
      sampleSum = 0;
      sampleCount = 0;
      return;
    }
    sampleSum += raw;
    sampleCount += 1;
    const now = Date.now();
    if (now - lastShownAt >= SPEED_REFRESH_MS) {
      displaySpeed.value = sampleCount > 0 ? sampleSum / sampleCount : raw;
      lastShownAt = now;
      sampleSum = 0;
      sampleCount = 0;
    }
  }
);
const speedParts = computed(() => splitBytes(displaySpeed.value));
const speedUnitLabel = computed(() => `${speedParts.value.unit}/s`);
const sizeFormat = (digits) => ({
  notation: "standard",
  minimumFractionDigits: digits,
  maximumFractionDigits: digits
});
const downloadedFormat = computed(() => sizeFormat(downloadedParts.value.digits));
const totalFormat = computed(() => sizeFormat(totalParts.value.digits));
const speedFormat = {
  notation: "standard",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
};
</script>

<template>
  <div :class="['ui-download-stats', { 'is-verify': verifying }]">
    <span class="size">
      <te :value="downloadedParts.value" :format="downloadedFormat" locales="en" :transform-timing="rollTransformTiming" :opacity-timing="rollOpacityTiming" />
      <span class="unit">{{ downloadedUnitLabel }}</span>
      <span class="of">{{ t("game.progress.of") }}</span>
      <te :value="totalParts.value" :format="totalFormat" locales="en" :transform-timing="rollTransformTiming" :opacity-timing="rollOpacityTiming" />
      <span class="unit">{{ totalUnitLabel }}</span>
    </span>
    <span v-if="!verifying" :key="0" class="speed">
      <te :value="speedParts.value" :format="speedFormat" locales="en" :transform-timing="rollTransformTiming" :opacity-timing="rollOpacityTiming" />
      <span class="unit">{{ speedUnitLabel }}</span>
    </span>
  </div>
</template>

<style scoped>
.ui-download-stats  {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-700);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.ui-download-stats.is-verify  {
  justify-content: center;
}

.size,
.speed  {
  display: inline-flex;
  align-items: flex-end;
  gap: 4px;
}

.of  {
  margin: 0 2px;
}
</style>
