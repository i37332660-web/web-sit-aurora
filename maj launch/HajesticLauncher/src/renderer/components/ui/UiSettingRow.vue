<script setup>
const props = defineProps({
  label: {},
  description: {},
  block: { type: Boolean }
});
</script>

<template>
  <div :class="['ui-setting-row', { block: block }]">
    <div class="ui-setting-row__text">
      <span class="ui-setting-row__label">{{ label }}</span>
      <span v-if="description" :key="0" class="ui-setting-row__desc">{{ description }}</span>
    </div>
    <div class="ui-setting-row__control"><slot /></div>
  </div>
</template>

<style scoped>
.ui-setting-row  {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.ui-setting-row.block  {
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
}

.ui-setting-row.block .ui-setting-row__control  {
  display: block;
  width: 100%;
}

.ui-setting-row__text  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.ui-setting-row__label  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
}

.ui-setting-row__desc  {
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
}

.ui-setting-row__control  {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
}
</style>
