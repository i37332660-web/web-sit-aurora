<script setup>
import { computed } from "vue";
import { languagesList } from "../../i18n/languages";
import ImageComponent from "../media/ImageComponent.vue";

const props = defineProps({
  lang: {}
});

const title = computed(() => languagesList.find((l) => l.code === props.lang)?.title ?? props.lang);
</script>

<template>
  <div class="ui-lang">
    <ImageComponent :path="`icons/launcher/flags/${props.lang}.svg`" :width="20" :height="20" :alt="lang" class="ui-lang__flag" />
    <span>{{ title }}</span>
  </div>
</template>

<style scoped>
.ui-lang  {
  display: flex;
  flex-direction: row;
  gap: 6px;
  cursor: pointer;
}

.ui-lang__flag  {
  flex: 0 0 auto;
  border-radius: 3px;
  overflow: hidden;
}

.ui-lang span  {
  text-transform: uppercase;
  color: var(--white-500);
  font-size: 14px;
  line-height: 21px;
  font-weight: 700;
  transition: color ease 0.2s;
}

.ui-lang:hover span,
.ui-lang.selected span  {
  color: white;
}
</style>
