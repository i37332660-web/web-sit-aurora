<script setup>
import { onClickOutside, useToggle } from "@vueuse/core";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { availableLocaleCodes, selectableLanguages, setLocale } from "../../i18n/index";
import { languagesList } from "../../i18n/languages";
import { useSettingsStore } from "../../stores/settings";
import UiIcon from "./UiIcon.vue";
import UiLang from "./UiLang.vue";

const { locale } = useI18n();
const settings = useSettingsStore();
const langs = selectableLanguages;
const rootRef = ref(null);
const [open, toggle] = useToggle(false);
onClickOutside(rootRef, () => {
  open.value = false;
});
const currentTitle = computed(
  () => languagesList.find((l) => l.code === locale.value)?.title ?? locale.value
);
async function onPick(code) {
  open.value = false;
  if (code === locale.value || !availableLocaleCodes.has(code)) return;
  try {
    await setLocale(code);
    settings.locale = code;
  } catch (err) {
    console.error("[lang] failed to switch locale", err);
  }
}
</script>

<template>
  <div ref="rootRef" :class="['ui-lang-select', { 'is-open': open }]">
    <button type="button" class="ui-lang-select__trigger" @click="toggle()">
      <span class="ui-lang-select__label">{{ currentTitle }}</span>
      <UiIcon name="world" class="ui-lang-select__icon" />
    </button>
    <Transition name="fade" appear="">
      <div v-if="open" :key="0" class="ui-lang-select__dropdown">
        <button v-for="lang in langs" :key="lang.code" type="button" :class="['ui-lang-select__item', { 'ui-lang-select__item--disabled': !availableLocaleCodes.has(lang.code) }]" :disabled="!availableLocaleCodes.has(lang.code)" @click="onPick(lang.code)">
          <UiLang :lang="lang.code" :class="{ selected: lang.code === locale }" />
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.ui-lang-select  {
  position: relative;
  -webkit-app-region: no-drag;
}

.ui-lang-select.is-open .ui-lang-select__trigger  {
  color: white;
}

.ui-lang-select__trigger  {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 5px;
  background-color: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  color: var(--white-500);
}

.ui-lang-select__trigger:hover  {
  color: white;
}

.ui-lang-select__label  {
  font-size: 14px;
  font-weight: 700;
  color: inherit;
  text-transform: uppercase;
  transition: color ease 0.2s;
}

.ui-lang-select__icon  {
  width: 20px;
  height: 20px;
  fill: currentColor;
  transition: color ease 0.2s;
}

.ui-lang-select__dropdown  {
  position: absolute;
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 15px;
  row-gap: 16px;
  width: 275px;
  box-sizing: border-box;
  padding: 14px;
  background-color: var(--bg-primary-color);
  border: 1px solid var(--white-100);
  border-radius: 10px;
  top: 100%;
  right: 0;
  left: auto;
  transform: translateY(10px);
}

.ui-lang-select__item  {
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.ui-lang-select__item--disabled  {
  cursor: not-allowed;
}

.fade-enter-active,
.fade-leave-active  {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to  {
  opacity: 0;
}
</style>
