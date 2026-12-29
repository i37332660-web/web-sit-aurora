<script setup>
import { computed } from "vue";
import UiIcon from "./UiIcon.vue";
import UiIconButton from "./UiIconButton.vue";

const props = defineProps({
  name: {},
  location: {},
  meta: {},
  current: { type: Boolean },
  removable: { type: Boolean }
});

const emit = defineEmits(["remove"]);

const subLine = computed(() => props.meta ? `${props.location} · ${props.meta}` : props.location);
</script>

<template>
  <div class="ui-device-row">
    <div class="ui-device-row__left">
      <div :class="['ui-device-row__icon', { 'is-current': current }]">
        <UiIcon name="devices" />
      </div>
      <div class="ui-device-row__text">
        <span class="ui-device-row__name">{{ name }}</span>
        <span class="ui-device-row__sub">{{ subLine }}</span>
      </div>
    </div>
    <UiIconButton v-if="removable" :key="0" blank="" icon="close" class="ui-device-row__remove" @click="emit('remove')" />
  </div>
</template>

<style scoped>
.ui-device-row  {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ui-device-row__left  {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.ui-device-row__icon  {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  border-radius: 25px;
  background-color: var(--surface-color);
}

.ui-device-row__icon .ui-icon  {
  width: 22px;
  height: 22px;
  fill: #fff;
}

.ui-device-row__icon.is-current  {
  background-color: var(--accent-color);
}

.ui-device-row__text  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.ui-device-row__name  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-device-row__sub  {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--white-700);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-device-row__remove  {
  flex: 0 0 auto;
}

.ui-device-row__remove:focus-visible  {
  outline-offset: -2px;
}
</style>
