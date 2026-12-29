<script setup>
import { useI18n } from "vue-i18n";
import UiArrowButton from "../../../components/ui/UiArrowButton.vue";
import UiButton from "../../../components/ui/UiButton.vue";
import UiImage from "../../../components/ui/UiImage.vue";
import UiMetaItem from "../../../components/ui/UiMetaItem.vue";
import UiModParamRow from "../../../components/ui/UiModParamRow.vue";
import ModConflictNotice from "./ModConflictNotice.vue";

const props = defineProps({
  rows: {},
  selectedIndex: {},
  variantImage: {},
  variantName: {},
  variantDescription: {},
  downloads: {},
  showArrows: { type: Boolean },
  conflictShow: { type: Boolean },
  conflictLabels: {},
  actionLabel: {},
  actionVariant: {},
  actionDisabled: { type: Boolean },
  actionLoading: { type: Boolean }
});

const emit = defineEmits(["select", "prev", "next", "action", "imageClick"]);

const { t } = useI18n();
</script>

<template>
  <section class="params">
    <div class="params__head">
      <span class="params__title">{{ t("mods.detail.modifications") }}</span>
      <span class="params__count">{{ "(" + rows.length + ")" }}</span>
    </div>
    <div class="params__body">
      <div class="params__list">
        <UiModParamRow v-for="(row, i2) in rows" :key="row.id" :name="row.name" :installed="row.installed" :selected="row.selected" :conflict="row.conflict" @click="emit('select', i2)" />
      </div>
      <Transition name="param-fade" mode="out-in">
        <div v-if="rows[selectedIndex]" :key="selectedIndex" class="params__detail">
          <Transition name="variant-fade" mode="out-in">
            <button v-if="variantImage" :key="variantImage" type="button" class="params__image" @click="emit('imageClick')">
              <img class="params__blur" :src="variantImage" alt="" aria-hidden="true" />
              <UiImage class="params__main-image" :src="variantImage" :radius="10" />
              <span class="params__focus-ring" aria-hidden="true" />
            </button>
          </Transition>
          <div v-if="showArrows" :key="0" class="variant">
            <UiArrowButton dir="left" @click="emit('prev')" />
            <Transition name="variant-fade" mode="out-in">
              <span :key="variantName" class="variant__name">{{ variantName }}</span>
            </Transition>
            <UiArrowButton dir="right" @click="emit('next')" />
          </div>
          <Transition name="variant-fade" mode="out-in">
            <p v-if="variantDescription" :key="variantDescription" class="variant__desc">
              {{ variantDescription }}
            </p>
          </Transition>
          <ModConflictNotice :show="conflictShow" :labels="conflictLabels" />
          <div class="params__row">
            <Transition name="variant-fade" mode="out-in">
              <UiButton :key="actionLabel" class="params__action" block="" uppercase="" text-weight="bold" :variant="actionVariant" :disabled="actionDisabled" :loading="actionLoading" @click="emit('action')">
                {{ actionLabel }}
              </UiButton>
            </Transition>
            <UiMetaItem v-if="downloads != null" :key="0" class="params__downloads" icon="download" :value="downloads" />
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.params  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.params__head  {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  line-height: 21px;
  font-weight: 600;
}

.params__head .params__title  {
  color: #fff;
}

.params__head .params__count  {
  color: var(--white-500);
}

.params__body  {
  display: grid;
  grid-template-columns: 1fr clamp(360px, 37%, 641px);
  gap: 30px;
  align-items: start;
}

.params__list  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.params__detail  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.params__image  {
  position: relative;
  aspect-ratio: 16/9;
  border-radius: 10px;
  border: 1px solid var(--white-100);
  overflow: hidden;
  cursor: pointer;
  padding: 0;
  background: transparent;
}

.params__image:focus-visible  {
  outline: none;
}

.params__image:focus-visible .params__focus-ring  {
  box-shadow: inset 0 0 0 2px var(--accent-color);
}

.params__focus-ring  {
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  pointer-events: none;
}

.params__blur  {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(25px);
  transform: scale(1.2);
}

.params__main-image  {
  position: absolute;
  inset: 10% 0;
}

.params__main-image :deep(.ui-image__img)  {
  width: auto;
  margin: 0 auto;
  border-radius: 10px;
  border: 1px solid var(--white-100);
}

.params__row  {
  display: flex;
  align-items: center;
  gap: 20px;
}

.params__action  {
  flex: 1;
}

.params__downloads  {
  flex: 0 0 auto;
  color: var(--white-500);
}

.params .variant  {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 30px;
}

.params .variant__name  {
  flex: 1;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.params .variant__desc  {
  margin: 0;
  text-align: start;
  font-size: 13px;
  font-weight: 500;
  line-height: 19.5px;
  color: var(--white-500);
}

.variant-fade-enter-active,
.variant-fade-leave-active  {
  transition: opacity 150ms ease;
}

.variant-fade-enter-from,
.variant-fade-leave-to  {
  opacity: 0;
}

.param-fade-enter-active,
.param-fade-leave-active  {
  transition: opacity 0.2s ease;
}

.param-fade-enter-from,
.param-fade-leave-to  {
  opacity: 0;
}
</style>
