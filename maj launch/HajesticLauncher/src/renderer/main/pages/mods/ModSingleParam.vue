<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import UiArrowButton from "../../../components/ui/UiArrowButton.vue";
import UiButton from "../../../components/ui/UiButton.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiImage from "../../../components/ui/UiImage.vue";
import UiMetaItem from "../../../components/ui/UiMetaItem.vue";
import ModConflictNotice from "./ModConflictNotice.vue";

const props = defineProps({
  modName: {},
  modDescription: {},
  variantDescription: {},
  downloads: {},
  installed: { type: Boolean },
  conflict: { type: Boolean },
  variantImage: {},
  variantName: {},
  showArrows: { type: Boolean },
  conflictShow: { type: Boolean },
  conflictLabels: {},
  actionLabel: {},
  actionVariant: {},
  actionDisabled: { type: Boolean },
  actionLoading: { type: Boolean }
});

const emit = defineEmits(["prev", "next", "action", "imageClick"]);

const { t } = useI18n();
const statusKind = computed(() => {
  if (props.installed) return "installed";
  if (props.conflict) return "conflict";
  return null;
});
const statusIcon = computed(() => {
  if (statusKind.value === "installed") return "done";
  if (statusKind.value === "conflict") return "warning";
  return null;
});
</script>

<template>
  <section class="single">
    <div class="single__head">
      <span class="single__title">{{ t("mods.detail.modifications") }}</span>
      <span class="single__count">(1)</span>
    </div>
    <div class="single__body">
      <Transition name="variant-fade" mode="out-in">
        <button v-if="variantImage" :key="variantImage" type="button" class="single__image-cell" @click="emit('imageClick')">
          <img class="single__blur" :src="variantImage" alt="" aria-hidden="true" />
          <UiImage class="single__image" :src="variantImage" :radius="10" />
          <span class="single__focus-ring" aria-hidden="true" />
        </button>
      </Transition>
      <div class="panel">
        <div class="panel__head">
          <div class="panel__status">
            <UiIcon v-if="statusIcon" :key="0" :name="statusIcon" :class="['panel__icon', statusKind]" />
            <span class="panel__name">{{ modName }}</span>
          </div>
          <p v-if="modDescription" :key="0" class="panel__desc">{{ modDescription }}</p>
        </div>
        <div class="panel__controls">
          <div v-if="showArrows" :key="0" class="variant">
            <UiArrowButton dir="left" @click="emit('prev')" />
            <Transition name="variant-fade" mode="out-in">
              <span :key="variantName" class="variant__name">{{ variantName }}</span>
            </Transition>
            <UiArrowButton dir="right" @click="emit('next')" />
          </div>
          <Transition name="variant-fade" mode="out-in">
            <p v-if="variantDescription" :key="variantDescription" class="panel__variant-desc">
              {{ variantDescription }}
            </p>
          </Transition>
          <div class="panel__row">
            <Transition name="variant-fade" mode="out-in">
              <UiButton :key="actionLabel" class="panel__action" block="" uppercase="" text-weight="bold" :variant="actionVariant" :disabled="actionDisabled" :loading="actionLoading" @click="emit('action')">
                {{ actionLabel }}
              </UiButton>
            </Transition>
            <UiMetaItem v-if="downloads != null" :key="0" class="panel__downloads" icon="download" :value="downloads" />
          </div>
        </div>
      </div>
    </div>
    <ModConflictNotice :show="conflictShow" :labels="conflictLabels" />
  </section>
</template>

<style scoped>
.single  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.single__head  {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  line-height: 21px;
  font-weight: 600;
}

.single__head .single__title  {
  color: #fff;
}

.single__head .single__count  {
  color: var(--white-500);
}

.single__body  {
  display: grid;
  grid-template-columns: 1fr clamp(360px, 37%, 641px);
  gap: 30px;
  align-items: stretch;
}

.single__image-cell  {
  position: relative;
  align-self: start;
  aspect-ratio: 16/9;
  border-radius: 10px;
  border: 1px solid var(--white-100);
  overflow: hidden;
  cursor: pointer;
  padding: 0;
  background: transparent;
}

.single__image-cell:focus-visible  {
  outline: none;
}

.single__image-cell:focus-visible .single__focus-ring  {
  box-shadow: inset 0 0 0 2px var(--accent-color);
}

.single__focus-ring  {
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  pointer-events: none;
}

.single__blur  {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(25px);
  transform: scale(1.2);
}

.single__image  {
  position: absolute;
  inset: 10% 0;
}

.single__image :deep(.ui-image__img)  {
  width: auto;
  margin: 0 auto;
  border-radius: 10px;
  border: 1px solid var(--white-100);
}

.panel  {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 20px;
  border: 1px solid var(--white-100);
  border-radius: 10px;
  background: var(--bg-secondary-color);
}

.panel__head  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.panel__controls  {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.panel__row  {
  display: flex;
  align-items: center;
  gap: 20px;
}

.panel__action  {
  flex: 1;
}

.panel__downloads  {
  flex: 0 0 auto;
  color: var(--white-500);
}

.panel__variant-desc  {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
}

.panel__status  {
  display: flex;
  align-items: center;
  gap: 8px;
}

.panel__status .panel__icon  {
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
}

.panel__status .panel__icon.installed  {
  fill: var(--status-success-color);
}

.panel__status .panel__icon.conflict  {
  fill: var(--status-danger-color);
}

.panel__status .panel__name  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.panel__desc  {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  overflow: hidden;
}

.variant  {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 30px;
}

.variant__name  {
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

.variant-fade-enter-active,
.variant-fade-leave-active  {
  transition: opacity 150ms ease;
}

.variant-fade-enter-from,
.variant-fade-leave-to  {
  opacity: 0;
}
</style>
