<script setup>
import { ref } from "vue";
import { useFocusTrap } from "../../composables/useFocusTrap";
import UiButton from "./UiButton.vue";
import UiIcon from "./UiIcon.vue";

const props = defineProps({
  open: { type: Boolean },
  title: {},
  confirmLabel: {},
  cancelLabel: {},
  message: {},
  icon: {},
  centered: { type: Boolean },
  theme: {}
});

const emit = defineEmits(["confirm", "cancel"]);

const trapRef = ref(null);
useFocusTrap(trapRef);

</script>

<template>
  <Teleport to="body">
    <Transition name="confirm-modal">
      <div v-if="open" :key="0" ref="trapRef" :class="['overlay', theme]">
        <div class="backdrop" aria-hidden="true" @click="emit('cancel')" />
        <div :class="['card', { centered: centered }]" role="alertdialog" aria-modal="true">
          <div :class="['head', { centered: centered }]">
            <UiIcon v-if="icon && centered" :key="0" :name="icon" class="hero-icon" />
            <p class="title">
              <UiIcon v-if="icon && !centered" :key="0" :name="icon" class="title__icon" />
              <span>{{ title }}</span>
            </p>
            <p v-if="message" :key="1" class="message">{{ message }}</p>
          </div>
          <div class="buttons">
            <UiButton variant="surface" block="" uppercase="" text-weight="bold" @click="emit('cancel')">
              {{ cancelLabel }}
            </UiButton>
            <UiButton variant="surface" block="" uppercase="" text-weight="bold" @click="emit('confirm')">
              {{ confirmLabel }}
            </UiButton>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay  {
  position: fixed;
  inset: 0;
  z-index: 120;
  display: grid;
  place-items: center;
}

.overlay.ro  {
  --accent-color: var(--ro-accent-color);
  --accent-color-rgb: var(--ro-accent-color-rgb);
}

.backdrop  {
  position: absolute;
  inset: 0;
  background: rgba(11, 11, 11, 0.55);
  backdrop-filter: blur(8px);
}

.card  {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 392px;
  max-width: calc(100vw - 40px);
  padding: 20px;
  border: 1px solid var(--white-100);
  border-radius: 14px;
  background-color: var(--bg-primary-color);
}

.card.centered  {
  gap: 20px;
  padding: 24px;
  border-radius: 10px;
  background: linear-gradient(180deg, rgba(var(--accent-color-rgb), 0.05) 20%, rgba(var(--accent-color-rgb), 0) 100%), var(--bg-primary-color);
}

.head  {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.head.centered  {
  align-items: center;
  gap: 10px;
}

.head.centered .title,
.head.centered .message  {
  text-align: center;
}

.hero-icon  {
  width: 48px;
  height: 48px;
  fill: var(--accent-color);
  margin-bottom: 5px;
}

.title  {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  text-transform: uppercase;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: #fff;
}

.title__icon  {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  fill: var(--accent-color);
}

.message  {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-400);
}

.buttons  {
  display: flex;
  gap: 10px;
}

.confirm-modal-enter-active,
.confirm-modal-leave-active  {
  transition: opacity 0.3s ease-in-out;
}

.confirm-modal-enter-active .backdrop,
.confirm-modal-enter-active .card,
.confirm-modal-leave-active .backdrop,
.confirm-modal-leave-active .card  {
  transition: opacity 0.3s ease-in-out;
}

.confirm-modal-enter-from .backdrop,
.confirm-modal-enter-from .card,
.confirm-modal-leave-to .backdrop,
.confirm-modal-leave-to .card  {
  opacity: 0;
}
</style>
