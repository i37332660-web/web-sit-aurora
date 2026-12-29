<script setup>
import { useElementSize } from "@vueuse/core";
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import UiDeviceRow from "../../../components/ui/UiDeviceRow.vue";
import UiDeviceRowSkeleton from "../../../components/ui/UiDeviceRowSkeleton.vue";
import UiEmptyState from "../../../components/ui/UiEmptyState.vue";
import { useProfileStore } from "../../../stores/profile";
import { formatRelativeTime } from "../../../utils/format";
import EndSessionModal from "./EndSessionModal.vue";

const PHANTOM_ROWS = 4;

const { t, locale } = useI18n();
const profile = useProfileStore();
const relativeLastUsed = (iso) => formatRelativeTime(iso, { locale: locale.value, justNow: t("profile.devices.justNow") });
const current = computed(() => profile.sessions.find((d2) => d2.isCurrent) ?? null);
const otherSections = computed(() => {
  const rest = profile.sessions.filter((d2) => !d2.isCurrent);
  return [
    {
      key: "others",
      title: t("profile.devices.others"),
      items: rest.filter((d2) => !d2.isTrustedDevice && !d2.isForeignDevice)
    },
    {
      key: "trusted",
      title: t("profile.devices.trusted"),
      items: rest.filter((d2) => d2.isTrustedDevice)
    },
    {
      key: "foreign",
      title: t("profile.devices.foreign"),
      items: rest.filter((d2) => !d2.isTrustedDevice && d2.isForeignDevice)
    }
  ].filter((section) => section.items.length > 0);
});
const phase = computed(() => {
  if (profile.sessionsLoading && profile.sessions.length === 0) return "loading";
  if (profile.sessions.length === 0) return "placeholder";
  return "content";
});
const phaseRef = ref(null);
const { height: phaseHeight } = useElementSize(phaseRef);
const stableHeight = ref(0);
watch(phaseHeight, (h2) => {
  if (h2 > 0) stableHeight.value = h2;
});
const swapStyle = computed(
  () => stableHeight.value > 0 ? { height: `${stableHeight.value.toString()}px` } : { height: "auto" }
);
const endOpen = ref(false);
const endId = ref(null);
function deviceName(d2) {
  const candidates = [
    d2.displayName,
    [d2.browser, d2.os].filter(Boolean).join(" · "),
    d2.source
  ];
  return candidates.find((c) => Boolean(c)) ?? t("profile.devices.unknownDevice");
}
function deviceLocation(d2) {
  return [d2.city, d2.country].filter(Boolean).join(", ") || t("profile.devices.unknownLocation");
}
function onRemove(id) {
  endId.value = id;
  endOpen.value = true;
}
void profile.loadSessions();
</script>

<template>
  <div class="settings-tab devices">
    <p class="devices__desc">{{ t("profile.devices.description") }}</p>
    <div class="devices__swap" :style="swapStyle">
      <Transition name="devices-swap" mode="out-in">
        <div :key="phase" ref="phaseRef" class="devices__phase">
          <div v-if="phase === 'loading'" :key="0" class="devices__list">
            <UiDeviceRowSkeleton v-for="n2 in PHANTOM_ROWS" :key="n2" />
          </div>
          <div v-else-if="phase === 'placeholder'" :key="1" class="devices__empty">
            <div class="devices__list">
              <UiDeviceRowSkeleton v-for="n2 in PHANTOM_ROWS" :key="n2" phantom="" />
            </div>
            <UiEmptyState class="devices__overlay" :text="profile.sessionsError ? t('profile.devices.error') : t('profile.devices.empty')" />
          </div>
          <template v-else>
          <section v-if="current" :key="0" class="devices__section">
            <p class="devices__title">{{ t("profile.devices.current") }}</p>
            <UiDeviceRow :name="deviceName(current)" :location="deviceLocation(current)" current="" />
          </section>
          <section v-for="section in otherSections" :key="section.key" class="devices__section">
            <p class="devices__title">{{ section.title }}</p>
            <div class="devices__list">
              <template v-for="(d2, i2) in section.items">
              <div v-if="i2 > 0" :key="0" class="devices__divider" />
              <UiDeviceRow :name="deviceName(d2)" :location="deviceLocation(d2)" :meta="relativeLastUsed(d2.updatedAt)" removable="" @remove="onRemove(d2.id)" />
              </template>
            </div>
          </section>
          </template>
        </div>
      </Transition>
    </div>
    <EndSessionModal :open="endOpen" :session-id="endId" @close="endOpen = false" />
  </div>
</template>

<style scoped>
.devices  {
  gap: 15px;
}

.devices__desc  {
  margin: 0;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--white-500);
}

.devices__swap  {
  position: relative;
  overflow: hidden;
  transition: height 0.3s ease;
}

.devices__phase  {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.devices__empty  {
  position: relative;
}

.devices__overlay  {
  position: absolute;
  inset: 0;
}

.devices__section  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.devices__title  {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  color: #fff;
}

.devices__list  {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.devices__divider  {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
}

.devices-swap-enter-active,
.devices-swap-leave-active  {
  transition: opacity 0.3s ease;
}

.devices-swap-enter-from,
.devices-swap-leave-to  {
  opacity: 0;
}
</style>
