<script setup>
import { computed, ref, watch } from "vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiSlider from "../../../components/ui/UiSlider.vue";

const clamp = (v2, lo, hi) => Math.min(Math.max(v2, lo), hi);

const nz = (n2) => n2 === 0 ? 0 : n2;

function coverScale(image, stage) {
  return Math.max(stage / image.width, stage / image.height);
}

function centerOffset(image, stage, scale) {
  return {
    x: (stage - image.width * scale) / 2,
    y: (stage - image.height * scale) / 2
  };
}

function clampOffset(offset, image, stage, scale) {
  return {
    x: clamp(offset.x, stage - image.width * scale, 0),
    y: clamp(offset.y, stage - image.height * scale, 0)
  };
}

function rezoomOffset(offset, stage, from, to) {
  const ratio = to / from;
  const c = stage / 2;
  return { x: c - (c - offset.x) * ratio, y: c - (c - offset.y) * ratio };
}

function sourceRect(stage, scale, offset) {
  const size = stage / scale;
  return { sx: nz(-offset.x / scale), sy: nz(-offset.y / scale), sw: size, sh: size };
}

const STAGE = 280;

const OUTPUT = 512;

const ZOOM_MAX = 3;

const QUALITY = 0.92;

const props = defineProps({
  src: {}
});

const stageEl = ref(null);
const imgEl = ref(null);
const natural = ref(null);
const zoom = ref(1);
const offset = ref({ x: 0, y: 0 });
const cover = computed(() => natural.value ? coverScale(natural.value, STAGE) : 1);
const scale = computed(() => cover.value * zoom.value);
const imgStyle = computed(() => {
  if (!natural.value) return { visibility: "hidden" };
  return {
    width: `${(natural.value.width * scale.value).toString()}px`,
    height: `${(natural.value.height * scale.value).toString()}px`,
    transform: `translate3d(${offset.value.x.toString()}px, ${offset.value.y.toString()}px, 0)`
  };
});
watch(
  () => props.src,
  () => {
    natural.value = null;
  }
);
function onLoad() {
  const el = imgEl.value;
  if (!el) return;
  const size = { width: el.naturalWidth, height: el.naturalHeight };
  natural.value = size;
  zoom.value = 1;
  offset.value = centerOffset(size, STAGE, coverScale(size, STAGE));
}
function onZoom(next) {
  if (natural.value) {
    const from = cover.value * zoom.value;
    const to = cover.value * next;
    offset.value = clampOffset(
      rezoomOffset(offset.value, STAGE, from, to),
      natural.value,
      STAGE,
      to
    );
  }
  zoom.value = next;
}
let drag = null;
function onDown(e2) {
  if (!natural.value) return;
  drag = { px: e2.clientX, py: e2.clientY, ox: offset.value.x, oy: offset.value.y };
  stageEl.value?.setPointerCapture(e2.pointerId);
}
function onMove(e2) {
  if (!drag || !natural.value) return;
  const next = { x: drag.ox + (e2.clientX - drag.px), y: drag.oy + (e2.clientY - drag.py) };
  offset.value = clampOffset(next, natural.value, STAGE, scale.value);
}
function onUp(e2) {
  drag = null;
  stageEl.value?.releasePointerCapture(e2.pointerId);
}
function toWebp() {
  const img = imgEl.value;
  if (!img || !natural.value) return "";
  const r = sourceRect(STAGE, scale.value, offset.value);
  const canvas = document.createElement("canvas");
  canvas.width = OUTPUT;
  canvas.height = OUTPUT;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.drawImage(img, r.sx, r.sy, r.sw, r.sh, 0, 0, OUTPUT, OUTPUT);
  return canvas.toDataURL("image/webp", QUALITY).replace(/^data:image\/webp;base64,/, "");
}
defineExpose({ toWebp });
</script>

<template>
  <div class="cropper">
    <div class="podlozhka">
      <div ref="stageEl" class="stage" @pointerdown="onDown" @pointermove="onMove" @pointerup="onUp" @pointercancel="onUp">
        <img ref="imgEl" class="img" :src="src" :style="imgStyle" alt="" draggable="false" @load="onLoad" />
        <div class="dim" aria-hidden="true" />
        <div class="ring" aria-hidden="true" />
      </div>
    </div>
    <div class="zoom">
      <UiIcon name="image" class="zoom__icon zoom__icon--sm" />
      <UiSlider :model-value="zoom" :min="1" :max="ZOOM_MAX" :step="0.01" @update:model-value="onZoom" />
      <UiIcon name="image" class="zoom__icon zoom__icon--lg" />
    </div>
  </div>
</template>

<style scoped>
.cropper  {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.podlozhka  {
  width: 300px;
  height: 300px;
  margin: 0 auto;
  display: grid;
  place-items: center;
  border-radius: 16px;
  background: var(--bg-secondary-color);
}

.stage  {
  position: relative;
  width: 280px;
  height: 280px;
  overflow: hidden;
  border-radius: 12px;
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.stage:active  {
  cursor: grabbing;
}

.img  {
  position: absolute;
  top: 0;
  left: 0;
  max-width: none;
  will-change: transform;
}

.dim  {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  box-shadow: 0 0 0 2000px rgba(11, 11, 11, 0.55);
  pointer-events: none;
}

.ring  {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid var(--accent-color);
  pointer-events: none;
}

.zoom  {
  display: flex;
  align-items: center;
  gap: 10px;
}

.zoom__icon  {
  flex: 0 0 auto;
  fill: var(--white-500);
}

.zoom__icon--sm  {
  width: 16px;
  height: 16px;
}

.zoom__icon--lg  {
  width: 24px;
  height: 24px;
}
</style>
