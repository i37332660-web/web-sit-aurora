<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { useMainApi } from "../../../api/index";
import UiButton from "../../../components/ui/UiButton.vue";
import UiCarousel from "../../../components/ui/UiCarousel.vue";
import UiCollapsibleText from "../../../components/ui/UiCollapsibleText.vue";
import UiConfirmModal from "../../../components/ui/UiConfirmModal.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiLikeButton from "../../../components/ui/UiLikeButton.vue";
import UiMediaViewer from "../../../components/ui/UiMediaViewer.vue";
import UiMetaItem from "../../../components/ui/UiMetaItem.vue";
import UiSocial from "../../../components/ui/UiSocial.vue";
import { useImagePreload } from "../../../composables/useImagePreload";
import { useModConflicts } from "../../../composables/useModConflicts";
import { leavesOf, useModSelection } from "../../../composables/useModSelection";
import { useModText } from "../../../composables/useModText";
import { useModsStore } from "../../../stores/mods";
import { useProjectStore } from "../../../stores/project";
import { proxiedImage } from "../../../utils/cdn";
import { renderMarkdown } from "../../../utils/markdown";
import { mediaTypeFromUrl } from "../../../utils/media";
import ModConflictNotice from "./ModConflictNotice.vue";
import ModParamsSection from "./ModParamsSection.vue";
import ModSingleParam from "./ModSingleParam.vue";

const props = defineProps({
  id: {}
});

const { t } = useI18n();
const router = useRouter();
const store = useModsStore();
const modText = useModText();
const project = useProjectStore();
const api = useMainApi();
const mod = computed(() => store.catalog.find((m2) => m2.id === props.id) ?? null);
const {
  hasParams,
  selectedParamIndex,
  selectedParam,
  selectedLeaves,
  selectedLeaf,
  currentLeafId,
  selectParam,
  prevVariant,
  nextVariant
} = useModSelection(mod, () => props.id);
const paramCount = computed(() => mod.value?.parameters.length ?? 0);
const directInstall = computed(() => paramCount.value === 0);
const singleParam = computed(() => paramCount.value === 1);
const deleteOpen = ref(false);
const busy = ref(false);
const lightbox = ref({
  open: false,
  items: [],
  index: 0
});
const variantImage = computed(() => {
  const firstImage = mod.value?.imgs.find((img) => mediaTypeFromUrl(img.url) === "image");
  const url = selectedLeaf.value?.imgUrl ?? selectedParam.value?.imgUrl ?? firstImage?.url ?? null;
  return url !== null ? proxiedImage(url) : null;
});
const media = computed(
  () => mod.value?.imgs.map((img) => ({
    preview: proxiedImage(img.url),
    kind: mediaTypeFromUrl(img.url),
    showZoom: true
  })) ?? []
);
const preloadUrls = computed(() => {
  const m2 = mod.value;
  if (!m2) return [];
  const urls = /* @__PURE__ */ new Set();
  for (const img of m2.imgs) {
    if (mediaTypeFromUrl(img.url) === "image") urls.add(proxiedImage(img.url));
  }
  for (const p of m2.parameters) {
    if (p.imgUrl !== null) urls.add(proxiedImage(p.imgUrl));
    for (const v2 of p.mods) if (v2.imgUrl !== null) urls.add(proxiedImage(v2.imgUrl));
  }
  return [...urls];
});
useImagePreload(preloadUrls);
const modTitle = computed(
  () => mod.value ? modText.title(mod.value.id, mod.value.name ?? mod.value.id) : ""
);
const selectedVariantName = computed(() => {
  const leaf = selectedLeaf.value;
  return leaf ? modText.title(leaf.id, leaf.title ?? leaf.id) : "";
});
const selectedVariantDescription = computed(
  () => selectedLeaf.value?.description ?? selectedParam.value?.description ?? ""
);
const descriptionHtml = computed(() => {
  const m2 = mod.value;
  if (!m2) return "";
  const md = modText.info(m2.id) ?? modText.description(m2.id) ?? m2.description ?? "";
  return md !== "" ? renderMarkdown(md) : "";
});
const modPlainDescription = computed(() => {
  if (descriptionHtml.value === "") return "";
  const spaced = descriptionHtml.value.replace(/></g, "> <");
  const text = new DOMParser().parseFromString(spaced, "text/html").body.textContent;
  return text.replace(/\s+/g, " ").trim();
});
const panelDownloads = computed(() => mod.value?.downloads ?? 0);
const SOCIAL_ICONS = ["discord", "telegram", "vk", "youtube"];
function isSocialIcon(id) {
  return SOCIAL_ICONS.includes(id);
}
const socials = computed(
  () => (mod.value?.author?.social ?? []).filter(
    (s) => isSocialIcon(s.id)
  )
);
const currentInstalled = computed(
  () => currentLeafId.value !== null && store.installedIds.has(currentLeafId.value)
);
const { currentConflict, conflictingMods, showConflict, isParamConflict } = useModConflicts({
  mod,
  hasParams,
  selectedParam,
  selectedLeaf,
  currentInstalled
});
const paramRows = computed(
  () => (mod.value?.parameters ?? []).map((p, i2) => ({
    id: p.id,
    name: modText.title(p.id, p.title ?? p.id),
    installed: leavesOf(p).some((l4) => store.installedIds.has(l4.id)),
    selected: i2 === selectedParamIndex.value,
    conflict: isParamConflict(p)
  }))
);
const actionVariant = computed(() => {
  if (currentConflict.value && !currentInstalled.value) return "surface";
  return currentInstalled.value ? "surface" : "primary";
});
const actionDisabled = computed(
  () => busy.value || store.installing !== null || store.aliveGateBusy || currentConflict.value && !currentInstalled.value
);
const actionLabel = computed(() => {
  if (currentInstalled.value) return t("mods.actions.uninstall");
  if (currentConflict.value) return t("mods.actions.incompatible");
  return t("mods.actions.install");
});
const currentLabel = computed(() => {
  if (!hasParams.value) return modTitle.value;
  const leaf = selectedLeaf.value;
  if (leaf) return modText.title(leaf.id, leaf.title ?? leaf.id);
  return selectedParam.value ? modText.title(selectedParam.value.id, selectedParam.value.title ?? selectedParam.value.id) : "";
});
function openGallery(items, index) {
  if (items.length === 0) return;
  lightbox.value = { open: true, items, index };
}
function openVariantInGallery() {
  if (variantImage.value !== null) {
    openGallery([{ preview: variantImage.value, kind: "image" }], 0);
  }
}
function onMediaExternal(url) {
  if (url !== "") void api.system.openExternal(url);
}
function onAction() {
  const id = currentLeafId.value;
  if (id === null || actionDisabled.value) return;
  if (currentInstalled.value) {
    deleteOpen.value = true;
  } else {
    void store.install(id, currentLabel.value);
  }
}
async function confirmDelete() {
  deleteOpen.value = false;
  const id = currentLeafId.value;
  if (id === null) return;
  busy.value = true;
  try {
    await store.uninstall(id, currentLabel.value);
  } finally {
    busy.value = false;
  }
}
function goBack() {
  void router.push({ name: "mods" });
}
watch(
  () => project.current,
  () => {
    void router.push({ name: "mods" });
  }
);
function onToggleLike() {
  void store.toggleReaction(props.id, "like");
}
function openLink(url) {
  void api.system.openExternal(url);
}
function onMarkdownClick(event) {
  const anchor = event.target.closest("a");
  if (anchor) {
    event.preventDefault();
    const href = anchor.getAttribute("href");
    if (href !== null && href !== "") void api.system.openExternal(href);
  }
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
  <div class="mod-page">
    <div class="top">
      <UiButton class="back" variant="surface" text-weight="medium" @click="goBack">
        <template #icon>
          <UiIcon name="arrow-left" />
        </template>
        {{ " " + t("mods.detail.back") }}
      </UiButton>
    </div>
    <div v-if="mod" :key="0" class="scroller">
      <div class="content">
        <div class="author-row">
          <div class="author">
            <span class="author__label">{{ t("mods.detail.author") }}</span>
            <span class="author__name">
              {{ mod.author?.name ?? t("mods.detail.noAuthor") }}
            </span>
          </div>
          <div v-if="socials.length" :key="0" class="socials">
            <UiSocial v-for="s in socials" :key="s.id" :icon="s.id" @click="openLink(s.url)" />
          </div>
          <UiLikeButton class="reactions" :liked="store.reactionFor(id) === 'like'" :likes="store.displayLikes(mod)" @toggle="onToggleLike" />
        </div>
        <UiCarousel v-if="media.length" :key="0" :items="media" size="medium" loop="" edge-fade="" @select="(i2) => openGallery(media, i2)" />
        <div class="title-row">
          <h1>{{ modTitle }}</h1>
          <UiMetaItem v-if="directInstall" :key="0" class="downloads" icon="download" :value="mod.downloads ?? 0" />
          <UiButton v-if="directInstall" :key="1" class="title-row__action" uppercase="" text-weight="bold" :variant="actionVariant" :disabled="actionDisabled" :loading="store.aliveGateBusy" @click="onAction">
            {{ actionLabel }}
          </UiButton>
        </div>
        <UiCollapsibleText v-if="descriptionHtml && !singleParam" :key="1">
          <div class="markdown" @click="onMarkdownClick" v-html="descriptionHtml" />
        </UiCollapsibleText>
        <ModParamsSection v-if="paramCount >= 2" :key="2" :rows="paramRows" :selected-index="selectedParamIndex" :variant-image="variantImage" :variant-name="selectedVariantName" :variant-description="selectedVariantDescription" :downloads="panelDownloads" :show-arrows="selectedLeaves.length > 1" :conflict-show="showConflict" :conflict-labels="conflictingMods" :action-label="actionLabel" :action-variant="actionVariant" :action-disabled="actionDisabled" :action-loading="store.aliveGateBusy" @select="selectParam" @prev="prevVariant" @next="nextVariant" @action="onAction" @image-click="openVariantInGallery" />
        <ModSingleParam v-else-if="singleParam" :key="3" :mod-name="paramRows[0]?.name ?? modTitle" :mod-description="modPlainDescription" :variant-description="selectedVariantDescription" :downloads="panelDownloads" :installed="currentInstalled" :conflict="currentConflict" :variant-image="variantImage" :variant-name="selectedVariantName" :show-arrows="selectedLeaves.length > 1" :conflict-show="showConflict" :conflict-labels="conflictingMods" :action-label="actionLabel" :action-variant="actionVariant" :action-disabled="actionDisabled" :action-loading="store.aliveGateBusy" @prev="prevVariant" @next="nextVariant" @action="onAction" @image-click="openVariantInGallery" />
        <ModConflictNotice v-else :key="4" :show="showConflict" :labels="conflictingMods" />
      </div>
    </div>
    <div v-else :key="1" class="state">
      {{ store.loading ? t("mods.loading") : t("mods.empty") }}
    </div>
    <UiConfirmModal :open="deleteOpen" icon="trash" :title="t('mods.confirmDelete.title')" :message="t('mods.confirmDelete.message', { name: currentLabel })" :confirm-label="t('mods.confirmDelete.confirm')" :cancel-label="t('mods.confirmDelete.cancel')" :theme="project.current ?? void 0" @confirm="confirmDelete" @cancel="deleteOpen = false" />
    <UiMediaViewer :open="lightbox.open" :items="lightbox.items" :start-index="lightbox.index" :theme="project.current ?? void 0" @close="lightbox.open = false" @external="onMediaExternal" />
  </div>
</template>

<style scoped>
.mod-page  {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

.top  {
  padding: 30px 30px 0 30px;
}

.top .back  {
  width: fit-content;
  white-space: nowrap;
  padding-right: 15px;
}

.state  {
  flex: 1;
  display: grid;
  place-items: center;
  color: var(--white-500);
  font-size: 14px;
  font-weight: 500;
}

.scroller  {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 20px 30px 30px;
  mask-image: linear-gradient(180deg, transparent 0, #000 20px, #000 calc(100% - 30px), transparent 100%);
  scrollbar-gutter: stable;
}

.scroller::-webkit-scrollbar  {
  display: none;
}

.content  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.author-row  {
  display: flex;
  align-items: center;
  gap: 15px;
}

.author-row .author  {
  display: flex;
  align-items: baseline;
  gap: 5px;
  font-size: 14px;
  line-height: 21px;
  font-weight: 500;
}

.author-row .author__label  {
  color: var(--white-500);
}

.author-row .author__name  {
  color: #fff;
  font-weight: 600;
}

.author-row .socials  {
  display: flex;
  gap: 8px;
}

.author-row .reactions  {
  margin-left: auto;
}

.title-row  {
  display: flex;
  align-items: center;
  gap: 15px;
}

.title-row h1  {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 27px;
  color: #fff;
}

.title-row .downloads  {
  flex: 0 0 auto;
  color: var(--white-500);
}

.title-row__action  {
  flex: 0 0 auto;
  width: fit-content;
  white-space: nowrap;
}

.markdown  {
  font-size: 14px;
  line-height: 21px;
  color: var(--white-700);
}

.markdown :deep(h1),
.markdown :deep(h2),
.markdown :deep(h3),
.markdown :deep(h4)  {
  margin: 0 0 6px;
  font-weight: 600;
  color: var(--white-700);
}

.markdown :deep(h2)  {
  font-size: 16px;
}

.markdown :deep(h3),
.markdown :deep(h4)  {
  font-size: 14px;
}

.markdown :deep(p)  {
  margin: 0 0 8px;
}

.markdown :deep(ul),
.markdown :deep(ol)  {
  margin: 0 0 8px;
  padding-left: 18px;
}

.markdown :deep(li)  {
  margin: 2px 0;
}

.markdown :deep(a)  {
  color: var(--accent-color);
  text-decoration: underline;
  cursor: pointer;
}

.markdown :deep(table)  {
  border-collapse: collapse;
  margin: 0 0 8px;
  max-width: 100%;
}

.markdown :deep(th),
.markdown :deep(td)  {
  border: 1px solid var(--white-100);
  padding: 6px 10px;
  text-align: left;
}

.markdown :deep(th)  {
  font-weight: 600;
  background-color: var(--bg-secondary-color);
}

.markdown :deep(:last-child)  {
  margin-bottom: 0;
}
</style>
