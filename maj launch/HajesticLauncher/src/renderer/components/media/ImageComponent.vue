<script setup>
import { computed, ref, watch } from "vue";
import { useLazyMount } from "../../composables/useLazyMount";
import { cdn, proxiedImage } from "../../utils/cdn";
import UiSkeleton from "../ui/UiSkeleton.vue";

const props = defineProps({
  path: {},
  alt: { default: "" },
  scope: { default: "ASSET" },
  eager: { type: Boolean, default: false },
  width: {},
  height: {}
});

const emit = defineEmits(["loaded", "error"]);

const { el, isVisible } = useLazyMount({ eager: props.eager });
const state = /* @__PURE__ */ ref("idle");
let attemptId = 0;
const cdnUrl = computed(() => proxiedImage(cdn(props.scope, props.path)));
const rootStyle = computed(() => ({
  width: typeof props.width === "number" ? `${String(props.width)}px` : props.width,
  height: typeof props.height === "number" ? `${String(props.height)}px` : props.height
}));
async function load() {
  const thisAttempt = ++attemptId;
  state.value = "loading";
  try {
    const img = new Image();
    img.src = cdnUrl.value;
    await img.decode();
    if (thisAttempt !== attemptId) return;
    state.value = "loaded";
    emit("loaded", props.path);
  } catch (err) {
    if (thisAttempt !== attemptId) return;
    state.value = "error";
    const e = err instanceof Error ? err : new Error(String(err));
    emit("error", e);
  }
}
watch(
  [isVisible, cdnUrl],
  ([visible]) => {
    if (visible) void load();
  },
  { immediate: true }
);
</script>

<template>
  <div ref="el" :class="['img-wrap', { 'is-loaded': state === 'loaded' }]" :style="rootStyle">
    <UiSkeleton v-if="state === 'error'" :key="0" />
    <img v-show="state !== 'error'" class="img-img" :src="state === 'idle' ? void 0 : cdnUrl" :alt="alt" draggable="false" />
  </div>
</template>

<style scoped>
.img-wrap  {
  display: inline-block;
  position: relative;
  min-width: 1em;
  min-height: 1em;
}

.img-img  {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.img-wrap.is-loaded .img-img  {
  opacity: 1;
}
</style>
