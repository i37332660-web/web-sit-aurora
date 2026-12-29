<script setup>
import { computed, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";
import { useMainApi } from "../../api/index";
import UiButton from "../../components/ui/UiButton.vue";
import UiCarousel from "../../components/ui/UiCarousel.vue";
import UiCollapsibleText from "../../components/ui/UiCollapsibleText.vue";
import UiEmptyState from "../../components/ui/UiEmptyState.vue";
import UiIcon from "../../components/ui/UiIcon.vue";
import UiImage from "../../components/ui/UiImage.vue";
import UiLikeButton from "../../components/ui/UiLikeButton.vue";
import UiMediaViewer from "../../components/ui/UiMediaViewer.vue";
import UiMetaItem from "../../components/ui/UiMetaItem.vue";
import UiSkeleton from "../../components/ui/UiSkeleton.vue";
import { useNewsStore } from "../../stores/news";
import { useProjectStore } from "../../stores/project";
import { proxiedImage } from "../../utils/cdn";
import { renderMarkdown } from "../../utils/markdown";
import { mediaTypeFromUrl } from "../../utils/media";
import { youtubeThumbnail } from "../../utils/videoGuides";

const props = defineProps({
  id: {}
});

const SK_LINES = ["100%", "96%", "88%", "100%", "92%", "70%"];
const { t } = useI18n();
const router = useRouter();
const route = useRoute();
const store = useNewsStore();
const project = useProjectStore();
const api = useMainApi();
const post = ref(null);
const loading = ref(true);
const numId = computed(() => Number(props.id));
const liked = computed(() => store.likedOf(numId.value));
const likeCount = computed(() => store.likesOf(numId.value));
const viewCount = computed(
  () => Math.max(store.viewsOf(numId.value) ?? 0, post.value?.stats.views ?? 0)
);
const bannerSrc = computed(() => post.value ? proxiedImage(post.value.bannerUrl) : "");
const dateLabel = computed(
  () => post.value ? new Date(post.value.publishedAt).toLocaleDateString("ru-RU") : ""
);
function videoAttachmentSrc(a) {
  if (a.url !== void 0 && a.url !== "") return a.url;
  return a.items?.[0]?.url ?? "";
}
const media = computed(
  () => (post.value?.attachments ?? []).flatMap((a) => {
    if (a.type === "video") {
      const src = videoAttachmentSrc(a);
      if (src === "") return [];
      const preview = proxiedImage(a.previewUrl ?? youtubeThumbnail(src));
      if (mediaTypeFromUrl(src) === "video") {
        return [{ kind: "video", preview, src: proxiedImage(src) }];
      }
      return [{ kind: "youtube", preview, src }];
    }
    const img = a.url ?? a.previewUrl ?? "";
    if (img === "") return [];
    return [{ kind: "image", preview: proxiedImage(img), showZoom: true }];
  })
);
const contentHtml = computed(() => post.value ? renderMarkdown(post.value.content) : "");
const lightbox = ref({ open: false, index: 0 });
function openGallery(index) {
  if (media.value.length === 0) return;
  lightbox.value = { open: true, index };
}
function onLike() {
  void store.toggleLike(numId.value);
}
function goBack() {
  if (route.query["from"] === "home") void router.push({ name: "play" });
  else void router.push({ name: "news" });
}
function onMediaExternal(url) {
  if (url !== "") void api.system.openExternal(url);
}
function onMarkdownClick(event) {
  const anchor = event.target.closest("a");
  if (anchor) {
    event.preventDefault();
    const href = anchor.getAttribute("href");
    if (href !== null && href !== "") void api.system.openExternal(href);
  }
}
onMounted(async () => {
  if (!Number.isInteger(numId.value) || numId.value <= 0) {
    loading.value = false;
    return;
  }
  post.value = await store.getPost(numId.value);
  loading.value = false;
});
</script>

<template>
  <div class="news-detail">
    <UiButton class="back" variant="surface" text-weight="medium" @click="goBack">
      <template #icon>
        <UiIcon name="arrow-left" />
      </template>
      {{ " " + t("main.news.detail.back") }}
    </UiButton>
    <Transition name="detail-fade" mode="out-in">
      <div v-if="loading" :key="'skel'" class="scroller">
        <div class="banner banner--skel"><UiSkeleton /></div>
        <div class="content">
          <div class="header">
            <UiSkeleton width="260px" height="27px" radius="6" />
            <UiSkeleton width="90px" height="21px" radius="6" />
          </div>
          <div class="sk-text">
            <UiSkeleton v-for="(w, i) in SK_LINES" :key="i" :width="w" height="14px" radius="4" />
          </div>
          <div class="meta">
            <UiSkeleton width="75px" height="30px" radius="8" />
            <UiSkeleton width="60px" height="20px" radius="6" />
          </div>
          <div class="sk-media">
            <UiSkeleton v-for="n in 4" :key="n" width="223px" height="180px" radius="10" />
          </div>
        </div>
      </div>
      <div v-else-if="post" :key="'post'" class="scroller">
        <div class="banner"><UiImage class="banner__img" :src="bannerSrc" /></div>
        <div class="content">
          <div class="header">
            <h1 class="header__title">{{ post.title }}</h1>
            <span class="header__date">{{ dateLabel }}</span>
          </div>
          <UiCollapsibleText v-if="contentHtml" :key="0" collapsed-height="138px">
            <div class="markdown" @click="onMarkdownClick" v-html="contentHtml" />
          </UiCollapsibleText>
          <div class="meta">
            <UiLikeButton :liked="liked" :likes="likeCount" @toggle="onLike" />
            <UiMetaItem class="meta__views" icon="visibility" :value="viewCount" />
          </div>
          <div v-if="media.length" :key="1" class="media">
            <p class="media__title">
              {{ t("main.news.detail.media", { count: media.length }) }}
            </p>
            <UiCarousel :items="media" size="medium" loop="" edge-fade="" @select="(i) => openGallery(i)" />
          </div>
        </div>
      </div>
      <div v-else :key="'error'" class="state">
        <UiEmptyState :text="t('main.news.detail.error')" />
      </div>
    </Transition>
    <UiMediaViewer :open="lightbox.open" :items="media" :start-index="lightbox.index" :theme="project.current ?? void 0" @close="lightbox.open = false" @external="onMediaExternal" />
  </div>
</template>

<style scoped>
.news-detail  {
  position: relative;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

.back  {
  position: absolute;
  top: 30px;
  left: 30px;
  z-index: 10;
  width: fit-content;
  white-space: nowrap;
}

.state  {
  flex: 1;
  display: grid;
  place-items: center;
}

.detail-fade-enter-active,
.detail-fade-leave-active  {
  transition: opacity 180ms ease;
}

.detail-fade-enter-from,
.detail-fade-leave-to  {
  opacity: 0;
}

.banner--skel::after  {
  display: none;
}

.sk-text  {
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin-top: 30px;
}

.sk-media  {
  display: flex;
  gap: 15px;
  overflow: hidden;
}

.scroller  {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0 30px 30px;
  mask-image: linear-gradient(180deg, transparent 0, #000 20px, #000 calc(100% - 30px), transparent 100%);
  scrollbar-gutter: stable;
}

.scroller::-webkit-scrollbar  {
  display: none;
}

.banner  {
  position: relative;
  margin: 0 -30px;
  height: 200px;
  overflow: hidden;
}

.banner__img  {
  position: absolute;
  inset: 0;
}

.banner__img :deep(.ui-image__img)  {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: auto;
  max-width: none;
  height: 100%;
}

.banner::after  {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(22, 22, 22, 0) 0%, #161616 100%);
}

.content  {
  position: relative;
  z-index: 1;
  margin-top: -44px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.header  {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 15px;
}

.header__title  {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 27px;
  color: #fff;
}

.header__date  {
  flex: 0 0 auto;
  color: rgba(255, 255, 255, 0.3);
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  white-space: nowrap;
}

.meta  {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  color: var(--white-500);
}

.media  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.media__title  {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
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
