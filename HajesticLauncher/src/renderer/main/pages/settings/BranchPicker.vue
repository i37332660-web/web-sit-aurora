<script setup>
import { onClickOutside } from "@vueuse/core";
import { computed, nextTick, ref } from "vue";
import { useI18n } from "vue-i18n";
import UiIcon from "../../../components/ui/UiIcon.vue";

const props = defineProps({
  modelValue: {}
});

const emit = defineEmits(["update:modelValue"]);

const { t } = useI18n();
const STANDARD_BRANCHES = ["release", "rc"];
const BRANCH_RE = /^[a-z0-9-]{1,32}$/i;
const open = ref(false);
const query = ref("");
const rootRef = ref(null);
const searchRef = ref(null);
onClickOutside(rootRef, () => open.value = false);
function toggle() {
  open.value = !open.value;
  if (open.value) {
    query.value = "";
    void nextTick(() => searchRef.value?.focus());
  }
}
function displayName(branch) {
  if (branch === "release") return "Release";
  if (branch === "rc") return "RC";
  return branch;
}
const options = computed(() => {
  const base = [...STANDARD_BRANCHES];
  if (!base.includes(props.modelValue)) base.unshift(props.modelValue);
  return base;
});
const filtered = computed(() => {
  const q3 = query.value.trim().toLowerCase();
  if (q3 === "") return options.value;
  return options.value.filter(
    (option) => option.toLowerCase().includes(q3) || displayName(option).toLowerCase().includes(q3)
  );
});
const customCandidate = computed(() => {
  const q3 = query.value.trim();
  if (q3 === "" || !BRANCH_RE.test(q3)) return null;
  if (options.value.some((option) => option.toLowerCase() === q3.toLowerCase())) return null;
  return q3;
});
function select(branch) {
  open.value = false;
  if (branch !== props.modelValue) emit("update:modelValue", branch);
}
function onEnter() {
  if (filtered.value.length === 1 && customCandidate.value === null) {
    const only = filtered.value[0];
    if (only !== void 0) select(only);
    return;
  }
  if (customCandidate.value !== null) select(customCandidate.value);
}
</script>

<template>
  <div ref="rootRef" :class="['branch-picker', { 'is-active': open }]">
    <button type="button" class="branch-picker__head" @click="toggle">
      <span class="branch-picker__value">{{ displayName(modelValue) }}</span>
      <UiIcon name="arrow-down" class="branch-picker__chevron" />
    </button>
    <Transition name="fade">
      <div v-if="open" :key="0" class="branch-picker__body">
        <input ref="searchRef" v-model="query" class="branch-picker__search" type="text" :placeholder="t('settings.developer.branch.search')" @keydown.enter="onEnter" />
        <button v-for="option in filtered" :key="option" type="button" :class="['branch-picker__item', { selected: option === modelValue }]" @click="select(option)">
          {{ displayName(option) }}
        </button>
        <button v-if="customCandidate !== null" :key="0" type="button" class="branch-picker__item branch-picker__item--custom" @click="select(customCandidate)">
          {{ t("settings.developer.branch.use", { branch: customCandidate }) }}
        </button>
        <p v-if="filtered.length === 0 && customCandidate === null" :key="1" class="branch-picker__empty">
          {{ t("settings.developer.branch.invalid") }}
        </p>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.branch-picker  {
  position: relative;
  min-width: 200px;
}

.branch-picker__head  {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 10px 15px;
  border: 1px solid var(--white-100);
  border-radius: 6px;
  background-color: var(--bg-secondary-color);
}

.branch-picker__head:focus-visible  {
  outline-offset: -3px;
}

.branch-picker__head  {
  color: #fff;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color ease 0.2s;
}

.branch-picker__head:hover  {
  background-color: var(--surface-color);
}

.branch-picker__chevron  {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  fill: var(--white-500);
  transition: transform 0.2s ease;
}

.branch-picker.is-active .branch-picker__chevron  {
  transform: rotate(180deg);
}

.branch-picker__body  {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  max-height: 260px;
  overflow-y: auto;
  padding: 6px;
  border: 1px solid var(--white-100);
  border-radius: 6px;
  background-color: var(--bg-secondary-color);
}

.branch-picker__search  {
  width: 100%;
  margin-bottom: 4px;
  padding: 8px 10px;
  border: 1px solid var(--white-100);
  border-radius: 4px;
  background: none;
  color: #fff;
  font: inherit;
  font-size: 13px;
}

.branch-picker__search::placeholder  {
  color: var(--white-500);
}

.branch-picker__search:focus  {
  outline: none;
  border-color: var(--accent-color);
}

.branch-picker__item  {
  padding: 8px 10px;
  border: 0;
  border-radius: 4px;
  background: none;
  color: #fff;
  font: inherit;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
}

.branch-picker__item:focus-visible  {
  outline-offset: -2px;
}

.branch-picker__item:hover  {
  background-color: var(--surface-color);
}

.branch-picker__item.selected  {
  background-color: var(--surface-color);
}

.branch-picker__item--custom  {
  color: var(--accent-color);
}

.branch-picker__empty  {
  margin: 0;
  padding: 8px 10px;
  font-size: 13px;
  color: var(--white-500);
}

.fade-enter-active,
.fade-leave-active  {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to  {
  opacity: 0;
}
</style>
