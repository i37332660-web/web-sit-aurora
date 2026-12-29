<script setup>
import { useI18n } from "vue-i18n";
import UiTag from "../../../components/ui/UiTag.vue";

const props = defineProps({
  show: { type: Boolean },
  labels: {}
});

const { t } = useI18n();
</script>

<template>
  <Transition name="variant-fade">
    <div v-if="show" :key="0" class="conflict">
      <span class="conflict__label">{{ t("mods.detail.incompatibleWith") }}</span>
      <div class="conflict__tags">
        <UiTag v-for="(name, i2) in labels" :key="i2" variant="danger">{{ name }}</UiTag>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.conflict  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.conflict__label  {
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
}

.conflict__tags  {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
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
