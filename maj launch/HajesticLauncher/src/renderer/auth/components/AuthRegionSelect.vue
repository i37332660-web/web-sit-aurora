<script setup>
import { onClickOutside, useToggle } from "@vueuse/core";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import ImageComponent from "../../components/media/ImageComponent.vue";
import { useRegionSelect } from "../../composables/useRegionSelect";

const { t } = useI18n();
const { region, regions, pick: setRegion } = useRegionSelect();
const rootRef = ref(null);
const [open, toggle] = useToggle(false);
const currentLabel = computed(() => t(`settings.general.region.${region.value}`));
onClickOutside(rootRef, () => {
  open.value = false;
});
function pick(next) {
  open.value = false;
  setRegion(next);
}
</script>

<template>
  <div ref="rootRef" :class="['auth-region-select', { 'is-open': open }]">
    <button type="button" class="auth-region-select__trigger" @click="toggle()">
      <span class="auth-region-select__label">{{ currentLabel }}</span>
      <ImageComponent :path="`icons/regions/${region}.svg`" :width="20" :height="20" class="auth-region-select__flag" />
    </button>
    <Transition name="fade" appear="">
      <div v-if="open" :key="0" class="auth-region-select__dropdown">
        <button v-for="r in regions" :key="r" type="button" :class="['auth-region-select__item', { selected: r === region }]" @click="pick(r)">
          <ImageComponent :path="`icons/regions/${r}.svg`" :width="22" :height="22" class="auth-region-select__item-flag" />
          <span class="auth-region-select__item-label">
            {{ t(`settings.general.region.${r}`) }}
          </span>
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.auth-region-select  {
  position: relative;
  -webkit-app-region: no-drag;
}

.auth-region-select.is-open .auth-region-select__trigger  {
  color: white;
}

.auth-region-select__trigger  {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  background-color: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  color: var(--white-500);
}

.auth-region-select__trigger:hover  {
  color: white;
}

.auth-region-select__label  {
  font-size: 14px;
  font-weight: 700;
  color: inherit;
  text-transform: uppercase;
  transition: color ease 0.2s;
}

.auth-region-select__flag  {
  flex-shrink: 0;
  border-radius: 4px;
  overflow: hidden;
}

.auth-region-select__dropdown  {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 200px;
  box-sizing: border-box;
  padding: 8px;
  background-color: var(--bg-primary-color);
  border: 1px solid var(--white-100);
  border-radius: 10px;
  top: 100%;
  right: 0;
  left: auto;
  transform: translateY(10px);
}

.auth-region-select__item  {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color ease 0.2s;
}

.auth-region-select__item:hover  {
  background-color: var(--surface-color);
}

.auth-region-select__item.selected  {
  background-color: var(--accent-color);
}

.auth-region-select__item.selected .auth-region-select__item-label  {
  color: white;
}

.auth-region-select__item-flag  {
  flex-shrink: 0;
  border-radius: 5px;
  overflow: hidden;
}

.auth-region-select__item-label  {
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-700);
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
