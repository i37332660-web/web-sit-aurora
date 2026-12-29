<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import UiIcon from "./UiIcon.vue";

const WIDTH = 300;

const GUTTER = 16;

const props = defineProps({
  anchor: {},
  visible: { type: Boolean },
  value: {},
  rules: {},
  extraItems: {},
  theme: {}
});

const { t } = useI18n();
const items = computed(
  () => props.rules.map((rule) => ({
    key: rule.key,
    label: rule.label(t),
    met: rule.test(props.value)
  }))
);
const extra = computed(() => props.extraItems ?? []);
const coords = ref(null);
function measure() {
  const el = props.anchor;
  if (!el || !props.visible) {
    coords.value = null;
    return;
  }
  const rect = el.getBoundingClientRect();
  if (rect.right + GUTTER + WIDTH <= window.innerWidth) {
    coords.value = { top: rect.top, left: rect.right + GUTTER };
  } else {
    coords.value = { top: rect.bottom + 8, left: rect.left };
  }
}
const style = computed(() => {
  const c = coords.value;
  if (!c) return void 0;
  return {
    position: "fixed",
    top: `${String(c.top)}px`,
    left: `${String(c.left)}px`,
    width: `${String(WIDTH)}px`
  };
});
let observer = null;
watch(
  () => props.anchor,
  (el) => {
    observer?.disconnect();
    observer = null;
    if (el) {
      observer = new ResizeObserver(() => {
        measure();
      });
      observer.observe(el);
    }
    measure();
  },
  { immediate: true, flush: "post" }
);
watch(
  () => props.visible,
  () => {
    measure();
  },
  { flush: "post" }
);
function onViewportChange() {
  measure();
}
onMounted(() => {
  window.addEventListener("scroll", onViewportChange, true);
  window.addEventListener("resize", onViewportChange);
});
onBeforeUnmount(() => {
  window.removeEventListener("scroll", onViewportChange, true);
  window.removeEventListener("resize", onViewportChange);
  observer?.disconnect();
  observer = null;
});
</script>

<template>
  <Teleport to="body">
    <Transition name="vpopup">
      <div v-if="visible && coords && (rules.length || extra.length)" :key="0" :class="['vpopup', theme]" :style="style">
        <div v-for="item in items" :key="item.key" :class="['vpopup__rule', { 'is-met': item.met }]">
          <span class="vpopup__box">
            <UiIcon name="done" class="vpopup__check" />
          </span>
          <span class="vpopup__label">{{ item.label }}</span>
        </div>
        <div v-for="item in extra" :key="item.key" :class="['vpopup__rule', `is-${item.tone}`]">
          <span class="vpopup__box">
            <UiIcon :name="item.tone === 'warn' ? 'warning' : 'done'" class="vpopup__check" />
          </span>
          <span class="vpopup__label">{{ item.label }}</span>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.vpopup  {
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-sizing: border-box;
  padding: 15px;
}

.vpopup.ro  {
  --accent-color: var(--ro-accent-color);
  --accent-color-rgb: var(--ro-accent-color-rgb);
}

.vpopup  {
  background-color: var(--bg-primary-color);
  border: 1px solid var(--white-100);
  border-radius: 10px;
  font-weight: 500;
  pointer-events: none;
}

.vpopup__rule  {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
}

.vpopup__box  {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  background-color: var(--bg-secondary-color);
  border: 1px solid var(--white-100);
  border-radius: 5px;
  transition: ease 0.2s;
  transition-property: background-color, border-color;
}

.vpopup__check  {
  width: 12px;
  height: 12px;
  fill: #fff;
  opacity: 0;
  transition: opacity ease 0.2s;
}

.vpopup__label  {
  font-size: 13px;
  line-height: 19.5px;
  color: var(--white-500);
  transition: color ease 0.2s;
}

.vpopup__rule.is-met .vpopup__box  {
  background-color: var(--accent-color);
  border-color: var(--accent-color);
}

.vpopup__rule.is-met .vpopup__check  {
  opacity: 1;
}

.vpopup__rule.is-met .vpopup__label  {
  color: #fff;
}

.vpopup__rule.is-warn .vpopup__box  {
  background-color: var(--status-danger-color);
  border-color: var(--status-danger-color);
}

.vpopup__rule.is-warn .vpopup__check  {
  opacity: 1;
}

.vpopup__rule.is-warn .vpopup__label  {
  color: var(--status-danger-color);
}

.vpopup__rule.is-checking .vpopup__label  {
  color: var(--white-300);
}

.vpopup-enter-active,
.vpopup-leave-active  {
  transition: opacity 140ms ease, transform 140ms ease;
}

.vpopup-enter-from  {
  opacity: 0;
  transform: translateX(-6px);
}

.vpopup-leave-to  {
  opacity: 0;
}
</style>
