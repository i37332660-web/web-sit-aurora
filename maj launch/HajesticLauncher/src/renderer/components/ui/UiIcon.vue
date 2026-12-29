<script setup>
import SVGComponent from "../media/SVGComponent.vue";
import { iconPath } from "./icons";

const props = defineProps({
  name: {},
  eager: { type: Boolean, default: false }
});
</script>

<template>
  <SVGComponent class="ui-icon" :path="iconPath(name)" scope="ASSET" :eager="eager" />
</template>

<style scoped>
.ui-icon :deep(svg)  {
  display: block;
  width: 100%;
  height: 100%;
  transition: fill 0.2s ease;
}
</style>
