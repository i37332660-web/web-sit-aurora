<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import SVGComponent from "../../components/media/SVGComponent.vue";
import UiButton from "../../components/ui/UiButton.vue";
import { useFocusTrap } from "../../composables/useFocusTrap";

const props = defineProps({
  modelValue: { type: Boolean }
});

const emit = defineEmits(["update:modelValue"]);

const trapRef = ref(null);
useFocusTrap(trapRef);
const { t } = useI18n();
const rules = computed(() => [t("auth.info.rule1"), t("auth.info.rule2"), t("auth.info.rule3")]);
function onDismiss() {
  emit("update:modelValue", false);
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" :key="0" ref="trapRef" class="overlay" @click.self="onDismiss">
        <div class="backdrop" aria-hidden="true" @click="onDismiss" />
        <div class="panel" role="dialog" aria-modal="true">
          <SVGComponent class="panel__logo" path="icons/launcher/logos/majestic_id.svg" scope="ASSET" eager="" />
          <p class="panel__intro">{{ t("auth.info.title") }}</p>
          <ul class="panel__rules">
            <li v-for="rule in rules" :key="rule" class="panel__rule">
              <span class="panel__bullet" aria-hidden="true">•</span>
              <span>{{ rule }}</span>
            </li>
          </ul>
          <UiButton class="cta" text-weight="strong" type="button" @click="onDismiss">
            {{ t("auth.info.gotIt") }}
          </UiButton>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay  {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  z-index: 95;
}

.backdrop  {
  position: absolute;
  inset: 0;
  background: rgba(11, 11, 11, 0.55);
  backdrop-filter: blur(8px);
}

.panel  {
  position: relative;
  z-index: 1;
  width: 390px;
  max-width: calc(100vw - 40px);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: var(--bg-primary-color);
  border: 1px solid var(--white-100);
  border-radius: 10px;
}

.panel__logo  {
  width: 144px;
  height: 54px;
  flex-shrink: 0;
}

.panel__logo :deep(svg)  {
  display: block;
  width: 100%;
  height: 100%;
}

.panel__intro  {
  width: 100%;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-700);
}

.panel__rules  {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.panel__rule  {
  display: flex;
  gap: 5px;
  align-items: flex-start;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: #fff;
}

.panel__bullet  {
  flex-shrink: 0;
  color: var(--accent-color);
}

.cta  {
  width: 100%;
  justify-content: center;
  text-transform: uppercase;
}

.modal-enter-active,
.modal-leave-active  {
  transition: opacity 0.3s ease-in-out;
}

.modal-enter-active .backdrop,
.modal-enter-active .panel,
.modal-leave-active .backdrop,
.modal-leave-active .panel  {
  transition: opacity 0.3s ease-in-out;
}

.modal-enter-from .backdrop,
.modal-enter-from .panel,
.modal-leave-to .backdrop,
.modal-leave-to .panel  {
  opacity: 0;
}
</style>
