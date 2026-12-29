<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { computed, ref, watch } from "vue";
import UiArrowButton from "./UiArrowButton.vue";
import UiMediaBlock from "./UiMediaBlock.vue";

const props = defineProps({
  items: {},
  size: { default: "medium" },
  hideButtons: { type: Boolean, default: false },
  loop: { type: Boolean, default: false },
  edgeFade: { type: Boolean, default: false },
  centerInsufficient: { type: Boolean, default: false },
  activeIndex: {}
});

const emit = defineEmits(["select"]);

const displayType = computed(() => props.size === "small" ? "compact" : "default");
const spaceBetween = computed(() => props.size === "small" ? 10 : 15);
const swiper = ref();
const atStart = ref(true);
const atEnd = ref(true);
const scrollable = ref(false);
const showPrev = computed(() => scrollable.value && (props.loop || !atStart.value));
const showNext = computed(() => scrollable.value && (props.loop || !atEnd.value));
function syncState(instance) {
  atStart.value = instance.isBeginning;
  atEnd.value = instance.isEnd;
  scrollable.value = !instance.isLocked;
}
function onSwiper(instance) {
  swiper.value = instance;
  syncState(instance);
  if (props.activeIndex != null) instance.slideTo(props.activeIndex, 0);
}
function onClick(instance) {
  const slide = instance.clickedSlide;
  if (slide === void 0) return;
  const attr = slide.getAttribute("data-swiper-slide-index");
  const index = attr !== null ? Number(attr) : instance.clickedIndex;
  if (Number.isInteger(index) && index >= 0) emit("select", index);
}
watch(
  () => props.activeIndex,
  (i2) => {
    if (i2 != null) swiper.value?.slideTo(i2, 300);
  }
);
</script>

<template>
  <div :class="['ui-carousel', [size, { 'edge-fade': edgeFade, 'is-loop': loop }]]">
    <div class="viewport">
      <Swiper class="track" slides-per-view="auto" :center-insufficient-slides="centerInsufficient" :space-between="spaceBetween" :resistance-ratio="0" resistance :loop="loop" @swiper="onSwiper" @click="onClick" @slide-change="syncState" @from-edge="syncState" @to-edge="syncState" @resize="syncState" @lock="syncState" @unlock="syncState">
        <SwiperSlide v-for="(item, i2) in items" :key="i2" class="slide">
          <UiMediaBlock :preview="item.preview" :kind="item.kind" :display-type="displayType" :show-zoom="item.showZoom" :tag="item.tag" :selected="i2 === activeIndex" @keydown="[ withKeys(withModifiers(($event) => emit('select', i2), ['prevent']), ['enter']), withKeys(withModifiers(($event) => emit('select', i2), ['prevent']), ['space']) ]" @focusin="swiper?.slideTo(i2)" />
        </SwiperSlide>
      </Swiper>
    </div>
    <template v-if="!hideButtons">
    <UiArrowButton :class="['nav nav-prev', { hidden: !showPrev }]" :tabindex="showPrev ? void 0 : -1" dir="left" @click="swiper?.slidePrev()" />
    <UiArrowButton :class="['nav nav-next', { hidden: !showNext }]" :tabindex="showNext ? void 0 : -1" dir="right" @click="swiper?.slideNext()" />
    </template>
  </div>
</template>

<style scoped>
.ui-carousel  {
  position: relative;
  width: 100%;
}

.ui-carousel.medium  {
  height: 180px;
}

.ui-carousel.small  {
  height: 80px;
}

.ui-carousel .viewport  {
  width: 100%;
  height: 100%;
}

.ui-carousel .track  {
  padding: 0 30px;
  width: 100%;
  height: 100%;
}

.ui-carousel.edge-fade.is-loop .viewport  {
  width: calc(100% + 60px);
  margin: 0 -30px;
  mask-image: linear-gradient(90deg, transparent 0, #000 30px, #000 calc(100% - 30px), transparent 100%);
}

.ui-carousel.edge-fade:not(.is-loop) .track  {
  padding: 0 30px;
  margin: 0 -30px;
  width: calc(100% + 60px);
  mask-image: linear-gradient(90deg, transparent 0, #000 30px, #000 calc(100% - 30px), transparent 100%);
}

.ui-carousel .slide  {
  width: auto;
}

.ui-carousel .nav  {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
}

.ui-carousel .nav-prev  {
  left: 15px;
}

.ui-carousel .nav-next  {
  right: 15px;
}

.ui-carousel .hidden  {
  opacity: 0;
  pointer-events: none;
}
</style>
