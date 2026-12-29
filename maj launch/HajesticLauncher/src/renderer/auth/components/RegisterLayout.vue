<script setup>
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import SVGComponent from "../../components/media/SVGComponent.vue";
import UiSlideRouterView from "../../components/ui/UiSlideRouterView.vue";
import UiStepProgress from "../../components/ui/UiStepProgress.vue";
import { useRegisterFlowStore } from "../../validation/schemaFromRules";

const { t } = useI18n();
const route = useRoute();
const flow = useRegisterFlowStore();
const ORDER = ["register-details", "register-credentials", "register-confirm"];
function stepOf(name) {
  const idx = ORDER.indexOf(name);
  return idx === -1 ? 1 : idx + 1;
}
const step = computed(() => stepOf(route.name));
const subtitle = computed(
  () => route.name === "register-confirm" ? t("auth.register.codeIntro", { email: flow.email }) : t("auth.register.intro")
);
const dir = ref(1);
watch(step, (next, prev) => {
  dir.value = next >= prev ? 1 : -1;
});
</script>

<template>
  <div class="register">
    <div class="head">
      <SVGComponent class="logo" path="icons/launcher/logos/majestic_id.svg" scope="ASSET" eager="" />
      <p class="subtitle">{{ subtitle }}</p>
    </div>
    <UiSlideRouterView :direction="dir" />
    <UiStepProgress :model-value="step" readonly="" :length="ORDER.length" />
  </div>
</template>

<style scoped>
.register  {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  min-height: 100%;
  padding: 30px;
  box-sizing: border-box;
}

.register .head  {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.register .logo  {
  flex-shrink: 0;
  width: 144px;
  height: 54px;
}

.register .logo :deep(svg)  {
  display: block;
  width: 100%;
  height: 100%;
}

.register .subtitle  {
  font-size: 13px;
  font-weight: 500;
  line-height: 19.5px;
  color: #fff;
  text-align: center;
}
</style>
