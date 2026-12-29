<script setup>
import { useElementSize } from "@vueuse/core";
import { computed, ref, watch } from "vue";
import { useFocusTrap } from "../../composables/useFocusTrap";
import UiIcon from "./UiIcon.vue";
import UiIconButton from "./UiIconButton.vue";

const props = defineProps({
  open: { type: Boolean },
  title: {},
  description: {},
  icon: {},
  width: { default: 392 },
  padding: { default: 24 },
  closeOnBackdrop: { type: Boolean, default: true },
  closable: { type: Boolean },
  theme: {},
  step: {},
  overflow: { default: "auto" },
  cardBackground: {}
});

const emit = defineEmits(["close"]);

const trapRef = ref(null);
useFocusTrap(trapRef);
const cardStyle = computed(() => ({
  width: `${props.width.toString()}px`,
  padding: `${props.padding.toString()}px`,
  ...props.cardBackground !== void 0 ? { background: props.cardBackground } : {},
  ...props.overflow === "visible" ? { overflowY: "visible" } : {}
}));
const stepped = computed(() => props.step !== void 0);
const stepRef = ref(null);
const { height: stepHeight } = useElementSize(stepRef);
const lastStepHeight = ref(0);
watch(stepHeight, (h2) => {
  if (h2 > 0) lastStepHeight.value = h2;
});
const viewportStyle = computed(() => {
  if (props.step === void 0) return {};
  const h2 = stepHeight.value > 0 ? stepHeight.value : lastStepHeight.value;
  return h2 > 0 ? { height: `${h2.toString()}px` } : { height: "auto" };
});
function onBackdrop() {
  if (props.closeOnBackdrop) emit("close");
}
</script>

<template>
  <Teleport to="body">
    <Transition name="ui-modal">
      <div v-if="open" :key="0" ref="trapRef" :class="['ui-modal', theme]">
        <div class="ui-modal__backdrop" aria-hidden="true" @click="onBackdrop" />
        <div :class="['ui-modal__card', { 'ui-modal__card--stepped': stepped }]" role="dialog" aria-modal="true" :style="cardStyle">
          <UiIconButton v-if="closable" :key="0" content="" icon="close" class="ui-modal__close" @click="emit('close')" />
          <div class="ui-modal__viewport" :style="viewportStyle">
            <Transition name="ui-modal-step" mode="out-in">
              <div :key="step ?? '_'" ref="stepRef" class="ui-modal__step">
                <div v-if="title || icon || description || $slots['title']" :key="0" class="ui-modal__head">
                  <header v-if="title || icon || $slots['title']" :key="0" class="ui-modal__title-row">
                    <UiIcon v-if="icon" :key="0" :name="icon" class="ui-modal__icon" />
                    <slot name="title">
                      <h2 class="ui-modal__title">{{ title }}</h2>
                    </slot>
                  </header>
                  <p v-if="description" :key="1" class="ui-modal__desc">{{ description }}</p>
                </div>
                <div class="ui-modal__body"><slot /></div>
                <footer v-if="$slots['footer']" :key="1" class="ui-modal__footer">
                  <slot name="footer" />
                </footer>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.ui-modal  {
  position: fixed;
  inset: 0;
  z-index: 120;
  display: grid;
  place-items: center;
}

.ui-modal.ro  {
  --accent-color: var(--ro-accent-color);
  --accent-color-rgb: var(--ro-accent-color-rgb);
}

.ui-modal__backdrop  {
  position: absolute;
  inset: 0;
  background: rgba(11, 11, 11, 0.55);
  backdrop-filter: blur(8px);
}

.ui-modal__card  {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  max-width: 92vw;
  max-height: 90vh;
  border: 1px solid var(--white-100);
  border-radius: 10px;
  background: var(--bg-primary-color);
  overflow-y: auto;
  transition: width 0.2s ease 0.2s;
}

.ui-modal__card--stepped  {
  overflow: hidden;
}

.ui-modal__card--stepped .ui-modal__viewport  {
  overflow: clip;
  overflow-clip-margin: 8px;
  transition: height 0.2s ease;
}

.ui-modal__viewport  {
  position: relative;
  width: 100%;
}

.ui-modal__step  {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ui-modal__close  {
  position: absolute;
  top: 9px;
  right: 9px;
  z-index: 2;
}

.ui-modal__head  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
}

.ui-modal__title-row  {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-right: 28px;
}

.ui-modal__icon  {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  fill: var(--accent-color);
}

.ui-modal__desc  {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-500);
}

.ui-modal__title  {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  text-transform: uppercase;
  color: #fff;
}

.ui-modal__footer  {
  display: flex;
  gap: 10px;
}

.ui-modal-enter-active,
.ui-modal-leave-active  {
  transition: opacity 0.3s ease-in-out;
}

.ui-modal-enter-active .ui-modal__backdrop,
.ui-modal-enter-active .ui-modal__card,
.ui-modal-leave-active .ui-modal__backdrop,
.ui-modal-leave-active .ui-modal__card  {
  transition: opacity 0.3s ease-in-out;
}

.ui-modal-enter-from .ui-modal__backdrop,
.ui-modal-enter-from .ui-modal__card,
.ui-modal-leave-to .ui-modal__backdrop,
.ui-modal-leave-to .ui-modal__card  {
  opacity: 0;
}

.ui-modal-step-enter-active,
.ui-modal-step-leave-active  {
  transition: opacity 0.2s ease;
}

.ui-modal-step-enter-from,
.ui-modal-step-leave-to  {
  opacity: 0;
}
</style>
