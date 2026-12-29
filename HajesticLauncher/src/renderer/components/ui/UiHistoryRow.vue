<script setup>
import { maskHwid, maskIp } from "../../utils/format";
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  location: {},
  datetime: {},
  ip: {},
  hwid: {},
  socialClub: {},
  revealed: { type: Boolean, default: false }
});

const emit = defineEmits(["toggle"]);


</script>

<template>
  <div class="ui-history-row">
    <div class="ui-history-row__left">
      <div class="ui-history-row__icon"><UiIcon name="history" /></div>
      <div class="ui-history-row__text">
        <span class="ui-history-row__loc">{{ location }}</span>
        <span class="ui-history-row__time">{{ datetime }}</span>
        <span v-if="hwid" :key="0" class="ui-history-row__meta">
          <span class="ui-history-row__meta-label">HWID:</span>
          <span class="ui-history-row__meta-value">{{ maskHwid(hwid) }}</span>
        </span>
        <span v-if="socialClub" :key="1" class="ui-history-row__meta">
          <span class="ui-history-row__meta-label">Social Club:</span>
          <span class="ui-history-row__meta-value">{{ socialClub }}</span>
        </span>
      </div>
    </div>
    <div class="ui-history-row__ip">
      <span class="ui-history-row__ip-label">IP:</span>
      <span class="ui-history-row__ip-value">{{ revealed ? ip : maskIp(ip) }}</span>
      <button type="button" class="ui-history-row__eye" :aria-pressed="revealed" @click="emit('toggle')">
        <UiIcon :name="revealed ? 'visibility' : 'visibility-off'" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.ui-history-row  {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 15px;
  background-color: var(--bg-secondary-color);
  border-radius: 10px;
}

.ui-history-row__left  {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.ui-history-row__icon  {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  border-radius: 25px;
  background-color: var(--surface-color);
}

.ui-history-row__icon .ui-icon  {
  width: 30px;
  height: 30px;
  fill: var(--white-500);
}

.ui-history-row__text  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.ui-history-row__loc  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-history-row__time  {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--white-700);
}

.ui-history-row__meta  {
  display: flex;
  gap: 5px;
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  min-width: 0;
}

.ui-history-row__meta-label  {
  flex: 0 0 auto;
  color: var(--white-700);
}

.ui-history-row__meta-value  {
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-history-row__ip  {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 30px;
  padding: 0 10px;
  background-color: var(--surface-color);
  border-radius: 8px;
}

.ui-history-row__ip-label  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-500);
}

.ui-history-row__ip-value  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
  font-feature-settings: "tnum";
}

.ui-history-row__eye  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--white-500);
  cursor: pointer;
  transition: color 0.2s ease;
}

.ui-history-row__eye:hover  {
  color: #fff;
}

.ui-history-row__eye :deep(svg)  {
  fill: currentColor;
}
</style>
