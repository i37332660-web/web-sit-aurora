<script setup>
import { useEventListener } from "@vueuse/core";
import { computed, ref, watch } from "vue";
import { useFocusTrap } from "../../composables/useFocusTrap";
import UiArrowButton from "./UiArrowButton.vue";
import UiCarousel from "./UiCarousel.vue";
import UiIcon from "./UiIcon.vue";
import UiIconButton from "./UiIconButton.vue";
import UiImage from "./UiImage.vue";

const props = defineProps({
  open: { type: Boolean },
  items: {},
  startIndex: { default: 0 },
  theme: {}
});

const emit = defineEmits(["close", "external"]);

const active = ref(0);
const activeItem = computed(() => props.items[active.value]);
const trapRef = ref(null);
useFocusTrap(trapRef);
watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) active.value = props.startIndex;
  }
);
function prev() {
  const n2 = props.items.length;
  if (n2 > 0) active.value = (active.value - 1 + n2) % n2;
}
function next() {
  const n2 = props.items.length;
  if (n2 > 0) active.value = (active.value + 1) % n2;
}
useEventListener(window, "keydown", (e2) => {
  if (!props.open) return;
  if (e2.key === "Escape") emit("close");
  else if (e2.key === "ArrowLeft") prev();
  else if (e2.key === "ArrowRight") next();
});
</script>

<template>
  <Teleport to="body">
    <Transition name="viewer">
      <div v-if="open && items.length > 0" :key="0" ref="trapRef" :class="['overlay', theme]">
        <div class="backdrop" aria-hidden="true" @click="emit('close')" />
        <div class="viewer" role="dialog" aria-modal="true">
          <div class="stage">
            <Transition name="big-fade" mode="out-in">
              <button v-if="activeItem?.kind === 'youtube'" :key="active" type="button" class="big big--play" @click="emit('external', activeItem.src ?? '')">
                <UiImage class="poster" :src="activeItem.preview" :radius="14" />
                <UiIcon name="playback" class="play-icon" />
              </button>
              <video v-else-if="activeItem?.kind === 'video'" :key="active" class="big" :src="activeItem.src ?? activeItem.preview" controls="" autoplay="" />
              <UiImage v-else :key="active" class="big" :src="activeItem?.src ?? activeItem?.preview ?? ''" :radius="14" />
            </Transition>
            <UiArrowButton v-if="items.length > 1" :key="0" class="nav nav-prev" dir="left" @click="prev" />
            <UiArrowButton v-if="items.length > 1" :key="1" class="nav nav-next" dir="right" @click="next" />
            <UiIconButton class="close" icon="close" @click="emit('close')" />
          </div>
          <UiCarousel v-if="items.length > 1" :key="0" class="strip" size="small" hide-buttons="" edge-fade="" center-insufficient="" :items="items" :active-index="active" @select="active = $event" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay  {
  position: fixed;
  inset: 0;
  z-index: 130;
  display: grid;
  place-items: center;
}

.overlay.ro  {
  --accent-color: var(--ro-accent-color);
  --accent-color-rgb: var(--ro-accent-color-rgb);
}

.backdrop  {
  position: absolute;
  inset: 0;
  background: rgba(11, 11, 11, 0.55);
  backdrop-filter: blur(8px);
}

.viewer  {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: min(124.3720930233vh, 80vw);
}

.stage  {
  position: relative;
  width: 100%;
}

.big  {
  display: block;
  width: 100%;
  aspect-ratio: 764/430;
  border-radius: 14px;
  border: 1px solid var(--white-100);
}

video.big  {
  object-fit: contain;
  background-color: #000;
}

video.big:focus-visible  {
  outline: 2px solid var(--accent-color);
  outline-offset: 2px;
}

.big--play  {
  position: relative;
  padding: 0;
  cursor: pointer;
  overflow: hidden;
  background-color: #000;
}

.big--play .poster  {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.big--play .play-icon  {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 64px;
  height: 64px;
  fill: var(--white-700);
  transition: fill 0.2s ease;
}

.big--play:hover .play-icon  {
  fill: #fff;
}

.nav  {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}

.nav::before  {
  content: "";
  position: absolute;
  inset: -40px -20px;
}

.nav.nav-prev  {
  left: -54px;
}

.nav.nav-next  {
  right: -54px;
}

.strip  {
  width: 100%;
}

.close  {
  position: absolute;
  top: 15px;
  right: 15px;
  z-index: 3;
}

.close :deep(.ui-icon)  {
  width: 20px;
  height: 20px;
}

.big-fade-enter-active,
.big-fade-leave-active  {
  transition: opacity 180ms ease;
}

.big-fade-enter-from,
.big-fade-leave-to  {
  opacity: 0;
}

.viewer-enter-active,
.viewer-leave-active  {
  transition: opacity 0.3s ease-in-out;
}

.viewer-enter-active .backdrop,
.viewer-enter-active .viewer,
.viewer-leave-active .backdrop,
.viewer-leave-active .viewer  {
  transition: opacity 0.3s ease-in-out;
}

.viewer-enter-from .backdrop,
.viewer-enter-from .viewer,
.viewer-leave-to .backdrop,
.viewer-leave-to .viewer  {
  opacity: 0;
}
</style>
