<script setup>
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import UiDownloadStats from "../../../components/ui/UiDownloadStats.vue";
import UiProgressBar from "../../../components/ui/UiProgressBar.vue";
import { useFocusTrap } from "../../../composables/useFocusTrap";
import { useModsStore } from "../../../stores/mods";
import { useProjectStore } from "../../../stores/project";

const { t } = useI18n();
const store = useModsStore();
const project = useProjectStore();
const trapRef = ref(null);
useFocusTrap(trapRef);
const installing = computed(() => store.installing);
const progress = computed(() => store.progress);
const hasProgress = computed(
  () => installing.value !== null && progress.value?.modId === installing.value.id
);
const fraction = computed(() => progress.value?.fraction ?? 0);
const speed = ref(0);
let lastBytes = 0;
let lastTime = 0;
watch(installing, (now) => {
  if (now !== null) {
    speed.value = 0;
    lastBytes = 0;
    lastTime = Date.now();
  }
});
watch(progress, (p) => {
  if (p === null || !hasProgress.value) return;
  const now = Date.now();
  const dt = (now - lastTime) / 1e3;
  if (lastTime > 0 && dt > 0) {
    const instant = Math.max(0, (p.bytesDownloaded - lastBytes) / dt);
    speed.value = speed.value === 0 ? instant : speed.value * 0.6 + instant * 0.4;
  }
  lastBytes = p.bytesDownloaded;
  lastTime = now;
});
function onCancel() {
  void store.cancelInstall();
}
</script>

<template>
  <Teleport to="body">
    <Transition name="mod-install">
      <div v-if="installing" :key="0" ref="trapRef" :class="['overlay', project.current ?? void 0]">
        <div class="backdrop" aria-hidden="true" />
        <div class="card" role="dialog" aria-modal="true">
          <p class="title">{{ installing.label }}</p>
          <p class="subtitle">{{ t("mods.install.title") }}</p>
          <div class="info">
            <UiProgressBar :fraction="hasProgress ? fraction : null" />
            <UiDownloadStats v-if="hasProgress && progress" :key="0" :downloaded="progress.bytesDownloaded" :total="progress.bytesTotal" :speed="speed" />
          </div>
          <button type="button" class="action" @click="onCancel">
            {{ t("common.buttons.cancel") }}
          </button>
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
  align-items: center;
  gap: 15px;
  width: 300px;
  padding: 24px;
  border: 1px solid var(--white-100);
  border-radius: 14px;
  background-color: var(--bg-primary-color);
}

.title  {
  margin: 0;
  text-transform: uppercase;
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #fff;
  text-align: center;
}

.subtitle  {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: var(--white-400);
  text-align: center;
}

.info  {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.action  {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 50px;
  padding: 0 10px;
  border: 0;
  border-radius: 8px;
  background-color: var(--surface-color);
  color: #fff;
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.action:hover  {
  background-color: var(--accent-color);
}

.mod-install-enter-active,
.mod-install-leave-active  {
  transition: opacity 0.3s ease-in-out;
}

.mod-install-enter-active .backdrop,
.mod-install-enter-active .card,
.mod-install-leave-active .backdrop,
.mod-install-leave-active .card  {
  transition: opacity 0.3s ease-in-out;
}

.mod-install-enter-from .backdrop,
.mod-install-enter-from .card,
.mod-install-leave-to .backdrop,
.mod-install-leave-to .card  {
  opacity: 0;
}
</style>
