<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import UiButton from "../../../components/ui/UiButton.vue";
import UiIcon from "../../../components/ui/UiIcon.vue";
import UiIconButton from "../../../components/ui/UiIconButton.vue";
import UiInput from "../../../components/ui/UiInput.vue";
import { backgroundRoutePath } from "../../../composables/useBackgroundRoute";
import { useFocusTrap } from "../../../composables/useFocusTrap";
import { useGameStore } from "../../../stores/game";
import { useProjectStore } from "../../../stores/project";
import { useSettingsStore } from "../../../stores/settings";

const DEFAULT_PORT = 7788;

const { t } = useI18n();
const router = useRouter();
const project = useProjectStore();
const gameStore = useGameStore();
const settings = useSettingsStore();
const trapRef = ref(null);
useFocusTrap(trapRef);
const isRo = computed(() => project.current === "ro");
const host = ref(settings.connectByIpHost);
const port = ref(settings.connectByIpPort);
const HOST_RE = /^(?:localhost|[\w.-]+|\d{1,3}(?:\.\d{1,3}){3})$/;
const portNumber = computed(() => port.value.trim() === "" ? DEFAULT_PORT : Number(port.value));
const portValid = computed(
  () => Number.isInteger(portNumber.value) && portNumber.value >= 1 && portNumber.value <= 65535
);
const canConnect = computed(() => HOST_RE.test(host.value.trim()) && portValid.value);
function onHostInput(value) {
  const colon = value.lastIndexOf(":");
  if (colon > 0) {
    const tail = value.slice(colon + 1);
    if (/^\d{1,5}$/.test(tail)) {
      host.value = value.slice(0, colon);
      port.value = tail;
      return;
    }
  }
  host.value = value;
}
function close() {
  void router.push(backgroundRoutePath());
}
async function onConnect() {
  if (!canConnect.value) return;
  settings.connectByIpHost = host.value.trim();
  settings.connectByIpPort = port.value.trim();
  const address = `${host.value.trim()}:${portNumber.value.toString()}`;
  const started = await gameStore.launch({
    serverId: `manual:${address}`.slice(0, 128),
    serverIp: address,
    serverName: address,
    serverBranch: "release",
    // Ручной коннект — дев-инструмент (alpha/beta): debug-флаг действует,
    // как в ориге (тот не гейтил debug вовсе).
    serverIsTest: true
  });
  if (started) close();
}
</script>

<template>
  <div :class="['connect-modal', { 'is-ro': isRo }]">
    <div class="connect-modal__backdrop" aria-hidden="true" @click="close" />
    <div ref="trapRef" class="connect-modal__card" role="dialog" aria-modal="true">
      <UiIconButton content="" icon="close" class="connect-modal__close" @click="close" />
      <div class="connect-modal__head">
        <div class="connect-modal__title">
          <UiIcon name="ip" class="connect-modal__title-icon" />
          <span>{{ t("main.connectByIp.title") }}</span>
        </div>
        <p class="connect-modal__desc">{{ t("main.connectByIp.description") }}</p>
      </div>
      <div class="connect-modal__fields">
        <div class="connect-modal__field connect-modal__field--host">
          <span class="connect-modal__label">
            {{ t("main.connectByIp.inputLabel") }}
          </span>
          <UiInput :model-value="host" :input-props="{ placeholder: t('main.connectByIp.placeholder') }" @update:model-value="onHostInput" @keydown.enter="onConnect">
            <template #prefix>
              <UiIcon name="ip" />
            </template>
          </UiInput>
        </div>
        <div class="connect-modal__field connect-modal__field--port">
          <span class="connect-modal__label">
            {{ t("main.connectByIp.portLabel") }}
          </span>
          <UiInput v-model="port" :input-props="{ placeholder: t('main.connectByIp.portPlaceholder'), inputmode: 'numeric' }" @keydown.enter="onConnect" />
        </div>
      </div>
      <div class="connect-modal__buttons">
        <UiButton variant="surface" uppercase="" text-weight="bold" @click="close">
          {{ t("main.connectByIp.cancel") }}
        </UiButton>
        <UiButton variant="surface" uppercase="" text-weight="bold" :disabled="!canConnect" @click="onConnect">
          {{ t("main.connectByIp.connect") }}
        </UiButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.connect-modal  {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: grid;
  place-items: center;
}

.connect-modal.ro  {
  --accent-color: var(--ro-accent-color);
  --accent-color-rgb: var(--ro-accent-color-rgb);
}

.connect-modal__backdrop  {
  position: absolute;
  inset: 0;
  background: rgba(11, 11, 11, 0.55);
  backdrop-filter: blur(8px);
  background: linear-gradient(180deg, rgba(121, 23, 53, 0) 0.36%, rgba(121, 23, 53, 0.3) 79.79%);
}

.connect-modal.is-ro .connect-modal__backdrop  {
  background: linear-gradient(180deg, rgba(200, 61, 61, 0) 0.36%, rgba(200, 61, 61, 0.3) 79.79%);
}

.connect-modal__card  {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 440px;
  max-width: 92vw;
  padding: 24px;
  border: 1px solid var(--white-100);
  border-radius: 10px;
  background: var(--bg-primary-color);
}

.connect-modal__close  {
  position: absolute;
  top: 9px;
  right: 9px;
  z-index: 2;
}

.connect-modal__head  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-right: 28px;
}

.connect-modal__fields  {
  display: flex;
  gap: 10px;
}

.connect-modal__title  {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  text-transform: uppercase;
  color: #fff;
}

.connect-modal__title-icon  {
  width: 16px;
  height: 16px;
  fill: var(--accent-color);
}

.connect-modal__desc  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-500);
}

.connect-modal__field  {
  display: flex;
  flex-direction: column;
  gap: 5px;
  cursor: text;
}

.connect-modal__field--host  {
  flex: 1 1 auto;
  min-width: 0;
}

.connect-modal__field--port  {
  flex: 0 0 110px;
}

.connect-modal__label  {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-500);
}

.connect-modal__buttons  {
  display: flex;
  gap: 10px;
}

.connect-modal__buttons :deep(.ui-button)  {
  flex: 1 1 0;
  height: 50px;
  justify-content: center;
  text-align: center;
}

.modal-enter-active,
.modal-leave-active  {
  transition: opacity 0.3s ease-in-out;
}

.modal-enter-active .connect-modal__backdrop,
.modal-enter-active .connect-modal__card,
.modal-leave-active .connect-modal__backdrop,
.modal-leave-active .connect-modal__card  {
  transition: opacity 0.3s ease-in-out;
}

.modal-enter-from .connect-modal__backdrop,
.modal-enter-from .connect-modal__card,
.modal-leave-to .connect-modal__backdrop,
.modal-leave-to .connect-modal__card  {
  opacity: 0;
}
</style>
