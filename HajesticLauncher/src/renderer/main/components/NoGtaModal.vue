<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { useMainApi } from "../../api/index";
import ImageComponent from "../../components/media/ImageComponent.vue";
import SVGComponent from "../../components/media/SVGComponent.vue";
import UiButton from "../../components/ui/UiButton.vue";
import UiModalBase from "../../components/ui/UiModalBase.vue";
import { useProjectName } from "../../composables/useProjectName";
import { useNotificationStore } from "../../stores/notifications";
import { useProjectStore } from "../../stores/project";

const CARD_BACKGROUND = "linear-gradient(180deg, rgba(var(--accent-color-rgb), 0.05) 20.21%, rgba(var(--accent-color-rgb), 0) 99.64%), var(--bg-primary-color)";

const BUY_URL = "https://majestic-rp.ru/keys/payment";

const props = defineProps({
  open: { type: Boolean }
});

const emit = defineEmits(["close"]);

const { t } = useI18n();
const api = useMainApi();
const notify = useNotificationStore();
const project = useProjectStore();
const projectName = useProjectName();
const busy = ref(false);
function onBuy() {
  void api.system.openExternal(BUY_URL);
}
async function onChooseFolder() {
  if (busy.value) return;
  busy.value = true;
  try {
    const dir = await api.system.chooseDirectory();
    if (dir === null) return;
    const result = await api.gameInstall.setPath({ path: dir, source: "custom" });
    if (result.ok) {
      notify.success(t("settings.advanced.changeGta.success"));
      emit("close");
    } else {
      notify.error(t(`settings.advanced.changeGta.errors.${result.reason}`));
    }
  } catch {
    notify.error(t("settings.advanced.error"));
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <UiModalBase :open="open" :theme="project.current ?? void 0" :card-background="CARD_BACKGROUND" :close-on-backdrop="!busy" @close="emit('close')">
    <div class="purchase">
      <ImageComponent class="purchase__logo" path="img/launcher/gta-logo.webp" eager="" :width="120" :height="120" />
      <div class="purchase__content">
        <h2 class="purchase__question">{{ t("game.noGta.title") }}</h2>
        <p class="purchase__text">
          {{ t("game.noGta.text", { project: projectName }) }}
        </p>
      </div>
      <div class="purchase__actions">
        <UiButton block="" uppercase="" variant="primary" text-weight="bold" @click="onBuy">
          <span class="purchase__buyLabel">
            <span>{{ t("game.noGta.buy") }}</span>
            <span class="purchase__bonusTag">
              <span>{{ t("game.noGta.bonusLabel") }}</span>
              <SVGComponent class="purchase__coinIcon" path="icons/launcher/ui/mj-coin.svg" scope="ASSET" eager="" />
              <span>{{ t("game.noGta.bonusAmount") }}</span>
            </span>
          </span>
        </UiButton>
        <UiButton block="" uppercase="" text-weight="bold" :loading="busy" :disabled="busy" @click="onChooseFolder">
          {{ t("game.noGta.choose") }}
        </UiButton>
      </div>
    </div>
  </UiModalBase>
</template>

<style scoped>
.purchase  {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
}

.purchase__logo  {
  flex: 0 0 auto;
}

.purchase__logo :deep(.img-wrap)  {
  min-height: 48px;
}

.purchase__logo :deep(.img-img)  {
  object-fit: contain;
}

.purchase__content  {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 5px;
  align-self: stretch;
}

.purchase__question  {
  margin: 0;
  text-align: left;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  text-transform: uppercase;
  color: #fff;
}

.purchase__text  {
  margin: 0;
  text-align: left;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: var(--white-500);
}

.purchase__actions  {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
  align-self: stretch;
}

.purchase__actions :deep(.ui-button.medium)  {
  box-sizing: border-box;
  height: 50px;
  min-height: 50px;
  padding: 5px 10px;
}

.purchase__buyLabel  {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.purchase__bonusTag  {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 30px;
  padding: 5px 10px;
  border-radius: 20px;
  border: 1px solid var(--white-100);
  background: #fff;
  color: var(--accent-color);
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  text-transform: uppercase;
}

.purchase__coinIcon  {
  flex: 0 0 auto;
  display: block;
}
</style>
