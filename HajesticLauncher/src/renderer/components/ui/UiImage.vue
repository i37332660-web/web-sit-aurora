<script setup>
import { onMounted, ref, watch } from "vue";
import UiSkeleton from "./UiSkeleton.vue";

const props = defineProps({
  src: {},
  alt: {},
  radius: {},
  fit: {}
});

const emit = defineEmits(["error", "load"]);

const imgEl = ref(null);
const loaded = ref(false);
watch(
  () => props.src,
  () => {
    loaded.value = false;
  }
);
function onLoad() {
  loaded.value = true;
  const el = imgEl.value;
  if (el !== null) {
    emit("load", { naturalWidth: el.naturalWidth, naturalHeight: el.naturalHeight });
  }
}
function onError(event) {
  emit("error", event);
}
onMounted(() => {
  const el = imgEl.value;
  if (el !== null && el.complete && el.naturalWidth > 0) onLoad();
});
</script>

<template>
  <div :class="['ui-image', { loaded: loaded }]">
    <Transition name="ui-image-skeleton">
      <UiSkeleton v-if="!loaded" :key="0" :radius="radius" />
    </Transition>
    <img ref="imgEl" class="ui-image__img" :src="src" :alt="alt ?? ''" :style="fit !== void 0 ? { objectFit: fit } : void 0" @load="onLoad" @error="onError" />
  </div>
</template>

<style scoped>
.ui-image  {
  position: relative;
  overflow: hidden;
}

.ui-image__img  {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.ui-image.loaded .ui-image__img  {
  opacity: 1;
}

.ui-image-skeleton-enter-active,
.ui-image-skeleton-leave-active  {
  transition: opacity 0.25s ease;
}

.ui-image-skeleton-enter-from,
.ui-image-skeleton-leave-to  {
  opacity: 0;
}
</style>
