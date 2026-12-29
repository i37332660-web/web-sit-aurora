<script setup>
import { numeric } from "../../utils/format";
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  icon: {},
  value: {}
});
</script>

<template>
  <div class="ui-meta-item">
    <UiIcon :name="icon" class="ui-icon" />
    <span class="ui-meta-value">
      {{ typeof value === "number" ? numeric(value) : value }}
    </span>
  </div>
</template>

<style scoped>
.ui-meta-item  {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 2px;
}

.ui-meta-item :deep(*)  {
  transition: color ease 0.2s;
}

.ui-meta-item .ui-icon  {
  width: 15px;
  height: 15px;
  fill: currentColor;
}

.ui-meta-item .ui-meta-value  {
  font-size: 12px;
  color: currentColor;
  font-weight: 500;
  line-height: 21px;
}
</style>
