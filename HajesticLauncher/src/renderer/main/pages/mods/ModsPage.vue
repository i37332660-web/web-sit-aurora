<script setup>
import { refDebounced } from "@vueuse/core";
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import UiContentCard from "../../../components/ui/UiContentCard.vue";
import UiContentCardSkeleton from "../../../components/ui/UiContentCardSkeleton.vue";
import UiDropdown from "../../../components/ui/UiDropdown.vue";
import UiEmptyState from "../../../components/ui/UiEmptyState.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiInput from "../../../components/ui/UiInput.vue";
import { useGridFillCount } from "../../../composables/useGridFillCount";
import { sortModsByPriority, useModText } from "../../../composables/useModText";
import { useModsStore } from "../../../stores/mods";
import { proxiedImage } from "../../../utils/cdn";
import { mediaTypeFromUrl } from "../../../utils/media";
import ListSectionHeader from "../../components/ListSectionHeader.vue";

const { t } = useI18n();
const router = useRouter();
const store = useModsStore();
const modText = useModText();
const scrollerRef = ref(null);
const skeletonCount = useGridFillCount(scrollerRef, { minColWidth: 250, rowHeight: 242, gap: 12 });
const query = ref("");
const debouncedQuery = refDebounced(query, 1500);
const searchPending = computed(() => query.value !== debouncedQuery.value);
const selectedCategories = ref(/* @__PURE__ */ new Set());
const showNew = ref(false);
const showPopular = ref(false);
function categoryLabel(c) {
  return c.title !== c.id ? c.title : modText.category(c.id);
}
const categoryItems = computed(() => [
  { text: t("mods.filter.new"), checkbox: showNew.value },
  { text: t("mods.filter.popular"), checkbox: showPopular.value },
  ...store.categories.map((c) => ({
    text: categoryLabel(c),
    checkbox: selectedCategories.value.has(c.id)
  }))
]);
function toggleCategory(id, on) {
  const next = new Set(selectedCategories.value);
  if (on) next.add(id);
  else next.delete(id);
  selectedCategories.value = next;
}
function onCategoryToggle(e2) {
  if (e2.idx === 0) {
    showNew.value = e2.value;
    return;
  }
  if (e2.idx === 1) {
    showPopular.value = e2.value;
    return;
  }
  const category = store.categories[e2.idx - 2];
  if (category) toggleCategory(category.id, e2.value);
}
function resetFilters() {
  showNew.value = false;
  showPopular.value = false;
  selectedCategories.value = /* @__PURE__ */ new Set();
}
const selectedCategoriesLabel = computed(() => {
  const parts = [
    ...showNew.value ? [t("mods.filter.new")] : [],
    ...showPopular.value ? [t("mods.filter.popular")] : [],
    ...[...selectedCategories.value].map((id) => {
      const cat = store.categories.find((c) => c.id === id);
      return cat ? categoryLabel(cat) : modText.category(id);
    })
  ];
  return parts.length > 0 ? parts.join(", ") : void 0;
});
const filtered = computed(() => {
  const q3 = debouncedQuery.value.trim().toLowerCase();
  const cats = selectedCategories.value;
  return store.catalog.filter((mod) => {
    if (showNew.value || showPopular.value) {
      const matchesVirtual = showNew.value && mod.isNew === true || showPopular.value && mod.isPopular === true;
      if (!matchesVirtual) return false;
    }
    if (cats.size > 0 && !cats.has(mod.category)) return false;
    if (q3 === "") return true;
    const haystack = [
      modText.title(mod.id, mod.name ?? mod.id),
      mod.name ?? mod.id,
      mod.id,
      modText.category(mod.category),
      mod.category,
      mod.categoryTitle ?? "",
      mod.author?.name ?? ""
    ].join(" ").toLowerCase();
    return haystack.includes(q3);
  });
});
const sorted = computed(() => sortModsByPriority(filtered.value));
function tagFor(mod) {
  if (mod.isNew === true) return t("mods.tags.new");
  if (mod.isPopular === true) return t("mods.tags.popular");
  return void 0;
}
function toCard(mod) {
  const tag = tagFor(mod);
  const cover = mod.imgs.find((img) => mediaTypeFromUrl(img.url) === "image")?.url ?? "";
  return {
    id: mod.id,
    data: {
      type: "mod",
      title: modText.title(mod.id, mod.name ?? mod.id),
      // Картинки модов — произвольные внешние URL, гоним через медиа-прокси,
      // чтобы CSP/CORS их не зарубили (для нашего CDN это no-op).
      imageUrl: proxiedImage(cover),
      controls: mod.parameters.length,
      downloads: mod.downloads ?? 0,
      likes: store.displayLikes(mod),
      ...tag !== void 0 ? { tag } : {}
    }
  };
}
const installedCards = computed(
  () => sorted.value.filter((m2) => store.isModInstalled(m2)).map(toCard)
);
const libraryCards = computed(
  () => sorted.value.filter((m2) => !store.isModInstalled(m2)).map(toCard)
);
const cards = computed(() => [...installedCards.value, ...libraryCards.value]);
const signature = computed(() => cards.value.map((c) => c.id).join(","));
function open(id) {
  void router.push({ name: "mod", params: { id } });
}
onMounted(() => {
  void store.loadCatalog();
  void store.refreshInstalled();
  store.enterModsSection();
});
onUnmounted(() => {
  store.leaveModsSection();
});
</script>

<template>
  <div class="mods">
    <ListSectionHeader icon="mods" :title="t('mods.header.title')" :subtitle="t('mods.header.subtitle')">
      <UiInput v-model="query" text-weight="medium" :loading="searchPending" :input-props="{ placeholder: t('mods.search.placeholder') }">
        <template #prefix>
          <UiIcon name="search" />
        </template>
      </UiInput>
      <UiDropdown :model-value="null" :items="categoryItems" :placeholder="t('mods.filter.label')" :display-text="selectedCategoriesLabel" @update:checkbox="onCategoryToggle">
        <template #prefixIcon>
          <UiIcon name="filter" />
        </template>
        <template #footer>
          <button class="filter-reset" type="button" @click.stop="resetFilters">
            {{ t("mods.filter.reset") }}
          </button>
        </template>
      </UiDropdown>
    </ListSectionHeader>
    <div ref="scrollerRef" class="scroller">
      <Transition name="list-fade" mode="out-in">
        <div v-if="store.loading || !store.loaded" :key="'skel'" class="fill">
          <div class="grid">
            <UiContentCardSkeleton v-for="n2 in skeletonCount" :key="n2" size="medium" />
          </div>
        </div>
        <div v-else-if="store.catalog.length === 0 || cards.length === 0" :key="'empty'" class="empty">
          <div class="grid">
            <UiContentCardSkeleton v-for="n2 in skeletonCount" :key="n2" size="medium" phantom="" />
          </div>
          <UiEmptyState class="empty__overlay" :text="store.catalog.length === 0 ? t('mods.empty') : t('mods.noMatch')" />
        </div>
        <div v-else :key="signature" class="sections">
          <section v-if="installedCards.length" :key="0" class="section">
            <h3 class="section-title section-title--installed">
              <UiIcon name="done" class="section-title__check" />
              {{ " " + t("mods.sections.installed") }}
            </h3>
            <div class="grid">
              <UiContentCard v-for="card in installedCards" :key="card.id" :data="card.data" size="medium" @click="open(card.id)" />
            </div>
          </section>
          <section v-if="libraryCards.length" :key="1" class="section">
            <h3 class="section-title">{{ t("mods.sections.library") }}</h3>
            <div class="grid">
              <UiContentCard v-for="card in libraryCards" :key="card.id" :data="card.data" size="medium" @click="open(card.id)" />
            </div>
          </section>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.mods  {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

.mods .ui-input  {
  flex: 1 1 auto;
}

.mods .ui-dropdown  {
  flex: 0 0 254px;
  min-width: 0;
}

.mods .filter-reset  {
  width: 100%;
  padding: 14px 15px;
  background-color: var(--bg-secondary-color);
  border: none;
  border-top: 1px solid var(--white-100);
  border-radius: 0 0 6px 6px;
  color: var(--accent-color);
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  text-align: left;
  cursor: pointer;
  transition: background-color ease 0.2s;
}

.mods .filter-reset:hover  {
  background-color: var(--surface-color);
}

.mods .filter-reset:focus-visible  {
  outline-offset: -2px;
}

.mods .scroller  {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 12px 30px 30px;
  mask-image: linear-gradient(180deg, transparent 0, #000 12px, #000 calc(100% - 30px), transparent 100%);
  scrollbar-gutter: stable;
}

.mods .scroller::-webkit-scrollbar  {
  width: 2px;
}

.mods .scroller::-webkit-scrollbar-thumb  {
  background: var(--surface-color);
  border-radius: 11px;
}

.mods .scroller::-webkit-scrollbar-track  {
  background: var(--bg-secondary-color);
  border-radius: 11px;
}

.mods .scroller .grid  {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 12px;
}

.mods .scroller .grid :deep(.ui-content-card),
.mods .scroller .grid :deep(.ui-content-card-skeleton)  {
  width: 100%;
}

.mods .scroller .sections  {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.mods .scroller .section  {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mods .scroller .section-title  {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: #fff;
}

.mods .scroller .section-title--installed .section-title__check  {
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  fill: var(--status-success-color);
}

.mods .scroller .section-title--installed::after  {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--white-100);
}

.mods .scroller .fill,
.mods .scroller .empty  {
  height: calc(100% + 30px);
  margin-bottom: -30px;
  overflow: hidden;
}

.mods .scroller .empty  {
  position: relative;
}

.mods .scroller .empty__overlay  {
  position: absolute;
  inset: 0;
}

.list-fade-enter-active,
.list-fade-leave-active  {
  transition: opacity 180ms ease;
}

.list-fade-enter-from,
.list-fade-leave-to  {
  opacity: 0;
}
</style>
