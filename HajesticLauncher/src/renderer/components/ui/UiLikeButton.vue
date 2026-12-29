<script setup>
import te from "@number-flow/vue";
import { ref } from "vue";
import rollTransformTiming from "./UiDownloadStats.vue";
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  liked: { type: Boolean },
  likes: {}
});

const emit = defineEmits(["toggle"]);

const COUNT_FORMAT = { notation: "compact", maximumFractionDigits: 1 };
const CLICK_COOLDOWN_MS = rollTransformTiming.duration;
let lastAcceptedAt = 0;
const beating = ref(false);
const onClick = () => {
  const now = Date.now();
  if (now - lastAcceptedAt < CLICK_COOLDOWN_MS) return;
  lastAcceptedAt = now;
  beating.value = true;
  emit("toggle");
};
</script>

<template>
  <button type="button" :class="['like-button', { active: liked }]" @click="onClick" @animationend="beating = false">
    <UiIcon name="heart" :class="['like-button__icon', { 'is-beating': beating }]" />
    <span class="like-button__count">
      <te :value="likes" :format="COUNT_FORMAT" locales="en" :transform-timing="rollTransformTiming" :opacity-timing="rollOpacityTiming" />
    </span>
  </button>
</template>

<style scoped>
.like-button  {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 10px;
  background: var(--white-050);
  border: 1px solid var(--white-100);
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.like-button :deep(svg)  {
  fill: var(--white-500);
  transition: fill 0.2s ease;
}

.like-button__icon  {
  width: 16px;
  height: 16px;
  flex: 0 0 auto;
}

.like-button__icon.is-beating  {
  animation: like-beat-dc29e1d6 320ms ease-in-out;
}

.like-button__count  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-500);
  transition: color 0.2s ease;
  font-variant-numeric: tabular-nums;
}

.like-button:hover  {
  background: var(--surface-color);
}

.like-button:hover .like-button__count  {
  color: #fff;
}

.like-button.active :deep(svg)  {
  fill: var(--accent-color);
}

.like-button.active .like-button__count  {
  color: #fff;
}
</style>
