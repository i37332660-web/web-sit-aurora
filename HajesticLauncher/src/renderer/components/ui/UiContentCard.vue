<script setup>
import { computed } from "vue";
import UiImage from "./UiImage.vue";
import UiMetaItem from "./UiMetaItem.vue";
import UiTag from "./UiTag.vue";

const props = defineProps({
  data: {},
  size: { default: "small" }
});

const isNews = computed(() => props.data.type === "news");
const cover = computed(
  () => props.data.type === "mod" ? props.data.imageUrl : props.data.previewUrl
);
const tags = computed(
  () => props.data.type === "mod" ? props.data.tag ? [props.data.tag] : [] : props.data.tags ?? []
);
</script>

<template>
  <button type="button" :class="['ui-content-card', [size, { 'ui-content-card--news': isNews }]]">
    <UiImage class="cover" :src="cover" />
    <div v-if="tags.length" :key="0" class="tags">
      <UiTag v-for="(tg, i2) in tags" :key="i2" size="small">{{ tg }}</UiTag>
    </div>
    <div class="ui-content-card__inner">
      <span v-if="data.type === 'news' && data.date" :key="0" class="news-date">{{ data.date }}</span>
      <p class="title">{{ data.title }}</p>
      <div class="metadata">
        <template v-if="data.type === 'mod'">
        <div class="group">
          <UiMetaItem v-if="data.downloads != null" :key="0" icon="download" :value="data.downloads" />
          <UiMetaItem v-if="data.likes != null" :key="1" icon="heart" :value="data.likes" />
        </div>
        <UiMetaItem v-if="data.controls > 0" :key="0" icon="controls" :value="data.controls" />
        </template>
        <template v-else>
        <UiMetaItem icon="heart" :value="data.stats.likes" />
        <UiMetaItem icon="visibility" :value="data.stats.views" />
        </template>
      </div>
    </div>
    <span class="focus-ring" aria-hidden="true" />
  </button>
</template>

<style scoped>
.ui-content-card  {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  height: 242px;
  border: 1px solid var(--white-100);
  border-radius: 10px;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  padding: 15px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
}

.ui-content-card:focus-visible  {
  outline: none;
}

.ui-content-card:focus-visible .focus-ring  {
  box-shadow: inset 0 0 0 2px var(--accent-color);
}

.ui-content-card .focus-ring  {
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;
  pointer-events: none;
}

.ui-content-card.small  {
  width: 211px;
}

.ui-content-card.medium  {
  width: 270px;
}

.ui-content-card .tags  {
  position: absolute;
  top: 15px;
  left: 15px;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.ui-content-card .tags .ui-tag  {
  padding: 4.5px 10px;
  line-height: 20px;
}

.ui-content-card .cover  {
  position: absolute;
  inset: 0;
}

.ui-content-card::before,
.ui-content-card::after  {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.ui-content-card::before  {
  background-image: linear-gradient(to top, var(--bg-primary-color), transparent);
}

.ui-content-card::after  {
  background-image: linear-gradient(180deg, rgba(var(--accent-color-rgb), 0) 0.36%, rgba(var(--accent-color-rgb), 0.6) 79.79%);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.ui-content-card:hover .metadata  {
  color: var(--white-700);
}

.ui-content-card:hover::after  {
  opacity: 1;
}

.ui-content-card--news .title  {
  margin-top: 0;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  max-height: 42px;
  transition: max-height 0.25s ease, -webkit-line-clamp 0s 0.25s, line-clamp 0s 0.25s;
  transition-behavior: allow-discrete;
}

.ui-content-card--news:hover .title  {
  -webkit-line-clamp: 4;
  line-clamp: 4;
  max-height: 84px;
  transition: max-height 0.25s ease, -webkit-line-clamp 0s 0s, line-clamp 0s 0s;
}

.ui-content-card__inner  {
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 2;
  min-width: 0;
  width: 100%;
}

.ui-content-card .news-date  {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--white-500);
}

.ui-content-card .title  {
  margin-top: 2px;
  margin-bottom: 0;
  font-weight: 500;
  line-height: 21px;
  font-size: 14px;
  min-width: 0;
  width: 100%;
}

.ui-content-card .metadata  {
  margin-top: 10px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  color: var(--white-500);
}

.ui-content-card .metadata .group  {
  display: flex;
  flex-direction: row;
  gap: 7px;
}
</style>
