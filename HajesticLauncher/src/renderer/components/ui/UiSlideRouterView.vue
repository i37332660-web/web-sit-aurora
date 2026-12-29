<script setup>
import { computed, ref } from "vue";
import { RouterView } from "vue-router";

const props = defineProps({
  direction: { default: 1 }
});

const active = ref(0);
const animating = computed(() => active.value > 0);
function onStart() {
  active.value += 1;
}
function onEnd() {
  active.value = Math.max(0, active.value - 1);
}
</script>

<template>
  <div :class="['slide-viewport', { 'is-animating': animating }]">
    <RouterView>
      <template #default="{ Component }">
        <Transition :name="direction >= 0 ? 'slide-left' : 'slide-right'" @before-enter="onStart" @before-leave="onStart" @after-enter="onEnd" @after-leave="onEnd" @enter-cancelled="onEnd" @leave-cancelled="onEnd">
          <component :is="Component" />
        </Transition>
      </template>
    </RouterView>
  </div>
</template>

<style scoped>
.slide-viewport  {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  overflow: visible;
}

.slide-viewport.is-animating  {
  overflow: hidden;
}

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active  {
  position: absolute;
  inset: 0;
  transition: transform 0.3s ease;
}

.slide-left-enter-from  {
  transform: translateX(100%);
}

.slide-left-leave-to  {
  transform: translateX(-100%);
}

.slide-right-enter-from  {
  transform: translateX(-100%);
}

.slide-right-leave-to  {
  transform: translateX(100%);
}
</style>
