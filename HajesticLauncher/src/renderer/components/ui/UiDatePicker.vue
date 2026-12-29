<script setup>
import { VueDatePicker as Nr } from "@vuepic/vue-datepicker";
import { de, enUS, pl, ru, uk } from "date-fns/locale";
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import UiIcon from "./UiIcon.vue";

const displayFormat = "dd.MM.yyyy";

const props = defineProps({
  modelValue: { default: null },
  title: { default: "" },
  placeholder: { default: "" },
  hint: { default: "" },
  textWeight: { default: "regular" },
  minAge: {}
});

const emit = defineEmits(["update:modelValue"]);

const { t, locale } = useI18n();
const DF_LOCALES = { ru, uk, pl, de, en: enUS };
const dpLocale = computed(() => DF_LOCALES[locale.value] ?? enUS);
const dateValue = computed(() => {
  if (!props.modelValue) return null;
  const [y, m, d] = props.modelValue.split("-").map(Number);
  if (y === void 0 || m === void 0 || d === void 0) return null;
  if (Number.isNaN(y) || Number.isNaN(m) || Number.isNaN(d)) return null;
  return new Date(y, m - 1, d);
});
const today = /* @__PURE__ */ new Date();
const minDate = new Date(1900, 0, 1);
const maxDate = computed(
  () => props.minAge === void 0 ? today : new Date(today.getFullYear() - props.minAge, today.getMonth(), today.getDate() - 1)
);
function toDateStr(d) {
  const y = String(d.getFullYear());
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
const maxDateStr = computed(() => toDateStr(maxDate.value));
const startDateStr = computed(() => toDateStr(dateValue.value ?? maxDate.value));
function onUpdate(value) {
  emit("update:modelValue", value ? toDateStr(value) : null);
}
</script>

<template>
  <label :class="['ui-datepicker', [{ 'ui-datepicker--empty': !modelValue }, textWeight]]" data-no-sound="">
    <span v-if="title" :key="0" class="ui-datepicker__title">{{ title }}</span>
    <div class="ui-datepicker__field">
      <Nr dark="" :model-value="dateValue" :enable-time-picker="false" :clearable="false" :locale="dpLocale" :min-date="minDate" :max-date="maxDateStr" :start-date="startDateStr" :hide-navigation="['month', 'year']" :month-change-on-scroll="false" :formats="{ input: displayFormat }" :placeholder="placeholder" auto-apply="" @update:model-value="onUpdate">
        <template #input-icon>
          <UiIcon name="calendar" class="ui-datepicker__icon" />
        </template>
        <template #action-row="{ selectDate, closePicker }">
          <button type="button" class="dp--select" @click="selectDate">
            <span>{{ t("auth.register.dateSelect") }}</span>
          </button>
          <button type="button" class="dp--reset" @click="closePicker">
            <span>{{ t("auth.register.dateClose") }}</span>
          </button>
        </template>
      </Nr>
      <span v-if="hint" :key="0" class="ui-datepicker__hint">{{ hint }}</span>
    </div>
  </label>
</template>

<style scoped>
.ui-datepicker  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
  cursor: pointer;
  user-select: none;
}

.ui-datepicker.regular  {
  font-weight: 400;
}

.ui-datepicker.medium  {
  font-weight: 600;
}

.ui-datepicker.bold  {
  font-weight: 700;
}

.ui-datepicker__title  {
  font-size: 12px;
  color: var(--white-500);
  line-height: 21px;
  transition: color 0.2s ease;
}

.ui-datepicker__field  {
  position: relative;
  width: 100%;
}

.ui-datepicker__hint  {
  position: absolute;
  top: 50%;
  right: 15px;
  transform: translateY(-50%);
  pointer-events: none;
  font-size: 12px;
  color: var(--white-300);
  white-space: nowrap;
  line-height: 18px;
}

.ui-datepicker :deep(.dp--main),
.ui-datepicker :deep(.dp--input_wrap)  {
  width: 100%;
}

.ui-datepicker :deep(.dp--input)  {
  box-sizing: border-box;
  width: 100%;
  min-height: 50px;
  padding: 14.5px 15px 14.5px 43px;
  background-color: var(--bg-secondary-color);
  border: 1px solid transparent;
  border-radius: 8px;
  color: var(--white-700);
  font-size: 14px;
  line-height: 21px;
  transition: background-color 0.15s;
  font-weight: 500;
  font-family: ProximaNova, -apple-system, BlinkMacSystemFont, sans-serif;
}

.ui-datepicker :deep(.dp--input::placeholder)  {
  color: var(--white-700);
}

.ui-datepicker :deep(.dp--input:hover),
.ui-datepicker :deep(.dp--input:focus)  {
  background-color: var(--surface-color);
}

.ui-datepicker :deep(.dp--input-icon)  {
  left: 15px;
  width: 20px;
  height: 20px;
  margin: 0;
  transform: translateY(-50%);
  color: var(--white-500);
}

.ui-datepicker :deep(.dp--input-icon svg)  {
  width: 100%;
  height: 100%;
  fill: currentColor;
}

.ui-datepicker:not(.ui-datepicker--empty) :deep(.dp--input-icon)  {
  color: var(--accent-color);
}

.ui-datepicker:not(.ui-datepicker--empty) :deep(.dp--input)  {
  color: white;
}

.ui-datepicker :deep(.dp--main)  {
  --dp-font-family: inherit;
  --dp-border-radius: 4px;
  --dp-cell-border-radius: 4px;
  --dp-common-transition: background-color 0.2s ease;
  --dp-month-year-row-height: 30px;
  --dp-month-year-row-button-size: 18px;
  --dp-button-icon-height: 18px;
  --dp-cell-size: 32px;
  --dp-cell-padding: 4px;
  --dp-input-icon-padding: 36px;
  --dp-input-padding: 10px 12px;
  --dp-menu-min-width: 288px;
  --dp-row-margin: 6px 0;
  --dp-menu-padding: 14px 14px 8px;
  --dp-font-size: 14px;
  --dp-preview-font-size: 14px;
  --dp-animation-duration: 0.2s;
  --dp-background-color: #252525;
  --dp-text-color: #ffffff;
  --dp-border-color: transparent;
  --dp-border-color-hover: transparent;
  --dp-border-color-focus: transparent;
}

.ui-datepicker :deep(.dp--arrow-top),
.ui-datepicker :deep(.dp--calendar-header),
.ui-datepicker :deep(.dp--calendar-header-separator),
.ui-datepicker :deep(.dp--tp-wrap)  {
  display: none;
}

.ui-datepicker :deep(.dp--clear-btn)  {
  display: none;
}

.ui-datepicker :deep(.dp--month-year-wrap)  {
  align-items: center;
  gap: 12px;
}

.ui-datepicker :deep(.dp--month-year-wrap .dp--arrow-btn-nav)  {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  cursor: pointer;
}

.ui-datepicker :deep(.dp--month-year-wrap .dp--arrow-btn-nav *)  {
  pointer-events: none;
}

.ui-datepicker :deep(.dp--month-year-wrap .dp--arrow-btn-nav .dp--inner-nav > svg)  {
  fill: var(--white-500);
  transition: fill 0.2s ease;
}

.ui-datepicker :deep(.dp--month-year-wrap .dp--arrow-btn-nav:hover .dp--inner-nav)  {
  background-color: transparent;
}

.ui-datepicker :deep(.dp--month-year-wrap .dp--arrow-btn-nav:hover .dp--inner-nav > svg)  {
  fill: #ffffff;
}

.ui-datepicker :deep(.dp--month-year-wrap .dp--month-year-wrap)  {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-gap: 8px;
}

.ui-datepicker :deep(.dp--month-year-wrap .dp--month-year-wrap .dp--month-year-select)  {
  width: 100%;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  background-color: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
  font-weight: 500;
  line-height: 100%;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.ui-datepicker :deep(.dp--month-year-wrap .dp--month-year-wrap .dp--month-year-select *)  {
  pointer-events: none;
}

.ui-datepicker :deep(.dp--month-year-wrap .dp--month-year-wrap .dp--month-year-select:hover)  {
  background-color: rgba(255, 255, 255, 0.2);
}

.ui-datepicker :deep(.dp--menu)  {
  border-radius: 6px;
  background-color: #181818;
  cursor: default;
}

.ui-datepicker :deep(.dp--overlay)  {
  border-radius: 6px;
  background-color: #181818;
  overflow: hidden;
}

.ui-datepicker :deep(.dp--overlay .dp--overlay-container)  {
  padding: 14px 14px 14px;
}

.ui-datepicker :deep(.dp--overlay .dp--overlay-col)  {
  height: 100%;
}

.ui-datepicker :deep(.dp--overlay .dp--overlay-cell)  {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.05);
  transition: background-color 0.2s ease;
}

.ui-datepicker :deep(.dp--overlay .dp--overlay-cell:not(.dp--overlay-cell-disabled):hover){
  background-color: var(--white-100);
}

.ui-datepicker :deep(.dp--overlay .dp--overlay-cell-active)  {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: var(--accent-color);
  box-shadow: 0 2px 16px 0 rgba(var(--accent-color-rgb), 0.35);
  transition: box-shadow 0.2s ease;
}

.ui-datepicker :deep(.dp--overlay .dp--overlay-cell-active:hover)  {
  box-shadow: 0 2px 16px 0 rgba(var(--accent-color-rgb), 0.75);
}

.ui-datepicker :deep(.dp--overlay .dp--overlay-cell-disabled)  {
  opacity: 0.5;
  cursor: not-allowed;
}

.ui-datepicker :deep(.dp--header-wrap)  {
  margin-bottom: 14px;
}

.ui-datepicker :deep(.dp--cell-inner)  {
  border-radius: 4px;
  background-color: var(--white-050);
  color: var(--white-700);
  font-size: 14px;
  text-align: center;
  font-weight: 500;
  line-height: 100%;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.ui-datepicker :deep(.dp--cell-inner:not(.dp--cell-disabled):not(.dp--active):hover){
  background-color: var(--white-200);
  color: white;
}

.ui-datepicker :deep(.dp--cell-inner.dp--active)  {
  background-color: var(--accent-color);
  box-shadow: 0 2px 16px 0 rgba(var(--accent-color-rgb), 0.35);
  color: #ffffff;
  transition: box-shadow 0.2s ease;
}

.ui-datepicker :deep(.dp--cell-inner.dp--cell-disabled)  {
  opacity: 0.5;
}

.ui-datepicker :deep(.dp--cell-inner.dp--cell-offset)  {
  opacity: 0.5;
}

.ui-datepicker :deep(.dp--cell-inner:is(.dp--cell-disabled):is(.dp--cell-offset)){
  opacity: 0.25;
}

.ui-datepicker :deep(.dp--today)  {
  border: none;
}

.ui-datepicker :deep(.dp--action-row)  {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-gap: 14px;
  padding: 8px 14px 14px;
  width: 100%;
  height: 60px;
}

.ui-datepicker :deep(.dp--action-row > button)  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  border-radius: 6px;
  background-color: rgba(255, 255, 255, 0.05);
  box-shadow: 0 2px 16px 0 transparent;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
}

.ui-datepicker :deep(.dp--action-row > button *)  {
  pointer-events: none;
}

.ui-datepicker :deep(.dp--action-row > button > span)  {
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  font-weight: 500;
  line-height: 100%;
  transition: color 0.2s ease;
}

.ui-datepicker :deep(.dp--action-row > button:hover)  {
  background-color: rgba(255, 255, 255, 0.1);
}

.ui-datepicker :deep(.dp--action-row > button:hover > span)  {
  color: #ffffff;
}

.ui-datepicker :deep(.dp--action-row > button.dp--select)  {
  background-color: var(--accent-color);
  box-shadow: 0 2px 16px 0 rgba(var(--accent-color-rgb), 0.35);
}

.ui-datepicker :deep(.dp--action-row > button.dp--select > span)  {
  color: #ffffff;
}

.ui-datepicker :deep(.dp--action-row > button.dp--select:hover)  {
  background-color: var(--accent-color);
  box-shadow: 0 2px 16px 0 rgba(var(--accent-color-rgb), 0.75);
}
</style>
