<script setup>
import { useEventListener } from "@vueuse/core";
import { ref } from "vue";
import UiIconButton from "../../../components/ui/UiIconButton.vue";
import { useFocusTrap } from "../../../composables/useFocusTrap";
import { useProjectStore } from "../../../stores/project";

const props = defineProps({
  closeOnBackdrop: { type: Boolean, default: true },
  allowEscape: { type: Boolean, default: true },
  scrollBody: { type: Boolean, default: true }
});

const emit = defineEmits(["close"]);

const project = useProjectStore();
const cardRef = ref(null);
useFocusTrap(cardRef);
function onBackdrop() {
  if (props.closeOnBackdrop) emit("close");
}
useEventListener(window, "keydown", (e2) => {
  if (props.allowEscape && e2.key === "Escape") emit("close");
});
</script>

<template>
  <div :class="['settings-shell', project.current ?? void 0]">
    <div class="settings-shell__backdrop" aria-hidden="true" @click="onBackdrop" />
    <div ref="cardRef" class="settings-shell__card" role="dialog" aria-modal="true">
      <aside class="settings-shell__nav">
        <div class="settings-shell__header"><slot name="header" /></div>
        <div class="settings-shell__nav-divider" />
        <nav class="settings-shell__tabs"><slot name="nav" /></nav>
        <div class="settings-shell__footer"><slot name="footer" /></div>
      </aside>
      <section class="settings-shell__body">
        <div class="settings-shell__close-scrim" aria-hidden="true" />
        <UiIconButton class="settings-shell__close" icon="close" @click="emit('close')" />
        <div :class="['settings-shell__scroll', { 'settings-shell__scroll--static': !scrollBody }]">
          <slot />
        </div>
        <div v-if="$slots['actions']" :key="0" class="settings-shell__actions"><slot name="actions" /></div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.settings-shell  {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: grid;
  place-items: center;
}

.settings-shell.ro  {
  --accent-color: var(--ro-accent-color);
  --accent-color-rgb: var(--ro-accent-color-rgb);
}

.settings-shell.ro  {
  --game-accent-color-rgb: var(--ro-game-accent-color-rgb);
}

.settings-shell__backdrop  {
  position: absolute;
  inset: 0;
  background: rgba(11, 11, 11, 0.55);
  backdrop-filter: blur(8px);
}

.settings-shell__card  {
  position: relative;
  z-index: 1;
  display: flex;
  width: clamp(920px, 48vw, 1000px);
  height: clamp(630px, 58vh, 700px);
  max-width: 92vw;
  max-height: 90vh;
  border: 1px solid var(--white-100);
  border-radius: 14px;
  background: var(--bg-primary-color);
  overflow: hidden;
}

.settings-shell__nav  {
  display: flex;
  flex-direction: column;
  width: 200px;
  flex: 0 0 200px;
  padding: 20px;
  background: var(--bg-secondary-color);
  border-right: 1px solid var(--white-100);
}

.settings-shell__nav-divider  {
  height: 1px;
  margin: 20px 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
}

.settings-shell__tabs  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.settings-shell :deep(.settings-shell__tab)  {
  display: flex;
  align-items: center;
  gap: 6px;
  border-radius: 4px;
  color: var(--white-500);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.2s ease;
  background: transparent;
  border: none;
  padding: 0;
  font-family: inherit;
  text-align: left;
}

.settings-shell :deep(.settings-shell__tab > span)  {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.settings-shell :deep(.settings-shell__tab .ui-icon)  {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  fill: currentColor;
}

.settings-shell :deep(.settings-shell__tab .ui-spinner)  {
  flex: 0 0 auto;
}

.settings-shell :deep(.settings-shell__tab:hover)  {
  color: var(--white-700);
}

.settings-shell :deep(.settings-shell__tab:disabled)  {
  pointer-events: none;
  opacity: 0.6;
}

.settings-shell :deep(.settings-shell__tab.is-active)  {
  color: #fff;
}

.settings-shell :deep(.settings-shell__tab.is-active .ui-icon)  {
  fill: var(--accent-color);
}

.settings-shell__footer  {
  margin-top: auto;
}

.settings-shell__body  {
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding-right: 9px;
}

.settings-shell__close-scrim  {
  position: absolute;
  top: 0;
  right: 0;
  width: 180px;
  height: 120px;
  z-index: 1;
  pointer-events: none;
  background: radial-gradient(180px 120px at 100% 0%, rgba(11, 11, 11, 0.35) 0%, rgba(11, 11, 11, 0.25) 55%, rgba(11, 11, 11, 0) 85%);
}

.settings-shell__close  {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
}

.settings-shell__scroll  {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 44px 9px 20px 20px;
  mask-image: linear-gradient(180deg, transparent 0, #000 20px, #000 calc(100% - 20px), transparent 100%);
  scrollbar-gutter: stable;
}

.settings-shell__scroll::-webkit-scrollbar  {
  width: 2px;
}

.settings-shell__scroll::-webkit-scrollbar-thumb  {
  background: var(--surface-color);
  border-radius: 11px;
}

.settings-shell__scroll::-webkit-scrollbar-track  {
  background: var(--bg-secondary-color);
  border-radius: 11px;
}

.settings-shell__scroll::-webkit-scrollbar-track  {
  margin-top: 44px;
  margin-bottom: 20px;
}

.settings-shell__scroll--static  {
  overflow: hidden;
  mask-image: none;
  padding: 0;
}

.settings-shell__scroll :deep(.tab-fade-enter-active),
.settings-shell__scroll :deep(.tab-fade-leave-active)  {
  transition: opacity 0.15s ease;
}

.settings-shell__scroll :deep(.tab-fade-enter-from),
.settings-shell__scroll :deep(.tab-fade-leave-to)  {
  opacity: 0;
}

.settings-shell__scroll :deep(.settings-tab)  {
  display: flex;
  flex-direction: column;
}

.settings-shell__scroll :deep(.settings-tab > .ui-setting-row + .ui-setting-row)  {
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid transparent;
  border-image: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent) 1;
}

.settings-shell__scroll :deep(.settings-tab > .ui-notice)  {
  margin-top: 15px;
}

.settings-shell__scroll :deep(.settings-tab .ui-button .label)  {
  font-size: 13px;
}

.settings-shell__actions  {
  flex: 0 0 auto;
  padding: 0 11px 20px 20px;
}

.modal-enter-active,
.modal-leave-active  {
  transition: opacity 0.3s ease-in-out;
}

.modal-enter-active .settings-shell__backdrop,
.modal-enter-active .settings-shell__card,
.modal-leave-active .settings-shell__backdrop,
.modal-leave-active .settings-shell__card  {
  transition: opacity 0.3s ease-in-out;
}

.modal-enter-from .settings-shell__backdrop,
.modal-enter-from .settings-shell__card,
.modal-leave-to .settings-shell__backdrop,
.modal-leave-to .settings-shell__card  {
  opacity: 0;
}
</style>
