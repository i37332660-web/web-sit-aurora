<script setup>
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  locked: { type: Boolean },
  title: {}
});
</script>

<template>
  <div :class="['ui-auth-indicator', locked ? 'locked' : 'unlocked']" role="img" :aria-label="title">
    <UiIcon :name="locked ? 'lock' : 'lock-off'" class="ui-icon" />
  </div>
</template>

<style scoped>
.ui-auth-indicator  {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px;
  border-radius: 8px;
  aspect-ratio: 1/1;
  width: 30px;
}

.ui-auth-indicator.locked  {
  background-color: rgba(66, 179, 38, 0.2);
  color: #42b326;
}

.ui-auth-indicator.unlocked  {
  background-color: rgba(231, 24, 42, 0.2);
  color: #e7182a;
}

.ui-auth-indicator .ui-icon  {
  width: 100%;
  height: 100%;
  fill: currentColor;
}
</style>
