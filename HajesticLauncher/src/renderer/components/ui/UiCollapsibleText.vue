<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import UiIcon from "./UiIcon.vue";

const TRANSITION_MS = 300;

const props = defineProps({
  defaultExpanded: { type: Boolean, default: false },
  blank: { type: Boolean, default: false },
  collapsedHeight: { default: "42px" }
});

const { t } = useI18n();
const expandableRef = ref(null);
const isExpanded = ref(props.defaultExpanded);
const canToggle = ref(true);
const collapsedPx = ref(parseFloorPx());
const currentHeight = ref(props.defaultExpanded ? "auto" : props.collapsedHeight);
const shownExpanded = computed(() => isExpanded.value || !canToggle.value);
const floorPx = computed(parseFloorPx);
function parseFloorPx() {
  return Math.max(0, parseFloat(props.collapsedHeight) || 0);
}
let expandTimer = null;
let scrollEl = null;
let observer = null;
function findScrollParent(el) {
  let p = el.parentElement;
  while (p) {
    const oy = getComputedStyle(p).overflowY;
    if (oy === "auto" || oy === "scroll") return p;
    p = p.parentElement;
  }
  return null;
}
function applyHeight() {
  currentHeight.value = shownExpanded.value ? "auto" : `${String(collapsedPx.value)}px`;
}
function recompute() {
  const el = expandableRef.value;
  if (!el) return;
  scrollEl ??= findScrollParent(el);
  const prev = el.style.height;
  el.style.height = "auto";
  const fullH = el.scrollHeight;
  if (scrollEl !== null && scrollEl.scrollHeight - scrollEl.clientHeight > 1) {
    const restH = scrollEl.scrollHeight - el.offsetHeight;
    const target = scrollEl.clientHeight - restH;
    collapsedPx.value = Math.min(Math.max(floorPx.value, target), fullH);
    canToggle.value = fullH > collapsedPx.value + 1;
  } else {
    canToggle.value = false;
  }
  el.style.height = prev;
  applyHeight();
}
const handleTextClick = () => {
  if (canToggle.value && !isExpanded.value) handleToggle();
};
function handleToggle() {
  const el = expandableRef.value;
  if (!el || !canToggle.value) return;
  if (expandTimer !== null) {
    clearTimeout(expandTimer);
    expandTimer = null;
  }
  if (!isExpanded.value) {
    el.style.height = "auto";
    const fullHeight = el.scrollHeight;
    el.style.height = `${String(collapsedPx.value)}px`;
    void el.offsetHeight;
    isExpanded.value = true;
    currentHeight.value = `${String(fullHeight)}px`;
    expandTimer = setTimeout(() => {
      expandTimer = null;
      currentHeight.value = "auto";
    }, TRANSITION_MS);
  } else {
    el.style.height = `${String(el.scrollHeight)}px`;
    void el.offsetHeight;
    isExpanded.value = false;
    currentHeight.value = `${String(collapsedPx.value)}px`;
  }
}
function onResize() {
  recompute();
}
onMounted(() => {
  recompute();
  observer = new ResizeObserver(onResize);
  if (scrollEl !== null) observer.observe(scrollEl);
  const content = expandableRef.value?.firstElementChild;
  if (content) observer.observe(content);
  window.addEventListener("resize", onResize);
});
onBeforeUnmount(() => {
  if (expandTimer !== null) clearTimeout(expandTimer);
  observer?.disconnect();
  observer = null;
  window.removeEventListener("resize", onResize);
});
</script>

<template>
  <div :class="['ui-collapsible-text', { isExpanded: shownExpanded, isCollapsed: canToggle && !isExpanded, isBlank: props.blank }]">
    <div ref="expandableRef" class="expandable" :style="{ height: currentHeight }" @click="handleTextClick">
      <slot />
    </div>
    <button v-if="canToggle" :key="0" class="toggle" @click="handleToggle">
      <span>
        {{ isExpanded ? t("common.buttons.collapse") : t("common.buttons.expand") }}
      </span>
      <UiIcon name="arrow-down" class="toggle-icon" />
    </button>
  </div>
</template>

<style scoped>
.ui-collapsible-text  {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  line-height: 21px;
  background-color: var(--bg-secondary-color);
  padding: 15px;
  border-radius: 10px;
  transition: background-color 0.3s ease;
}

.ui-collapsible-text.isBlank  {
  background-color: transparent;
  padding: 0;
  border-radius: 0;
}

.ui-collapsible-text .expandable  {
  align-self: stretch;
  overflow: hidden;
  transition: height 0.3s ease;
  font-size: 14px;
  font-weight: 500;
  overflow-wrap: break-word;
}

.ui-collapsible-text .expandable :deep(img)  {
  max-width: 100%;
  height: auto;
}

.ui-collapsible-text .expandable :deep(pre)  {
  max-width: 100%;
  overflow-x: auto;
}

.ui-collapsible-text.isCollapsed .expandable  {
  mask-image: linear-gradient(180deg, #000 60%, transparent);
  cursor: pointer;
}

.ui-collapsible-text.isExpanded  {
  background-color: #222222;
}

.ui-collapsible-text.isExpanded .toggle .toggle-icon  {
  transform: rotate(180deg);
}

.ui-collapsible-text .toggle  {
  background-color: transparent;
  border: none;
  border-radius: 5px;
  display: flex;
  flex-direction: row;
  align-items: center;
  color: var(--white-500);
  gap: 6px;
  cursor: pointer;
}

.ui-collapsible-text .toggle:hover  {
  color: white;
}

.ui-collapsible-text .toggle span  {
  color: inherit;
  font-size: 14px;
  user-select: none;
  transition: color 0.3s ease;
  font-weight: 500;
}

.ui-collapsible-text .toggle .toggle-icon  {
  width: 18px;
  height: 18px;
  fill: currentColor;
  transition: transform 0.3s ease;
}
</style>
