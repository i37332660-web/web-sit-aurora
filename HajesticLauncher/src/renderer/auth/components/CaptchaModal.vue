<script setup>
import { computed, onBeforeUnmount, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { toApiError } from "../../api/bridgeError";
import { useCaptchaPrompt } from "../../validation/schemaFromRules";
import { loadScript, SMARTCAPTCHA_SRC, TURNSTILE_SRC } from "../captcha/loadScript";

const { locale } = useI18n();
const captcha = useCaptchaPrompt();
const widgetContainerRef = ref(null);
const overlayShown = ref(false);
const isSmartCaptcha = computed(() => captcha.activeConfig.value?.config.type === "smartcaptcha");
const widgetSize = { width: 296, height: 58 };
function smartCaptchaHl(code) {
  if (code === "ua") return "uk";
  if (["ru", "en", "be", "kk", "tt", "uk", "uz"].includes(code)) return code;
  return "ru";
}
let currentWidgetId;
let currentType;
let solvedThisRun = false;
let renderStartedAt = 0;
let interactiveEverShown = false;
function destroyWidget() {
  if (!currentWidgetId) return;
  if (currentType === "turnstile" && window.turnstile) {
    window.turnstile.remove(currentWidgetId);
  } else if (currentType === "smartcaptcha" && window.smartCaptcha) {
    window.smartCaptcha.destroy(currentWidgetId);
  }
  currentWidgetId = void 0;
  currentType = void 0;
  overlayShown.value = false;
}
function failPrompt(message) {
  destroyWidget();
  captcha.resolve({ kind: "error", error: toApiError(new Error(message)) });
}
async function renderWidget(active, container) {
  destroyWidget();
  solvedThisRun = false;
  renderStartedAt = Date.now();
  interactiveEverShown = false;
  const config = active.config;
  console.warn("[captcha] render", {
    type: config.type,
    siteKey: "siteKey" in config ? config.siteKey : "(none)",
    container: !!container,
    box: container.getBoundingClientRect()
  });
  if (config.type === "turnstile") {
    await loadScript(TURNSTILE_SRC);
    if (captcha.activeConfig.value !== active) return;
    const ts = window.turnstile;
    if (!ts) throw new Error("turnstile global missing after script load");
    currentType = "turnstile";
    currentWidgetId = ts.render(container, {
      sitekey: config.siteKey,
      theme: "dark",
      appearance: "interaction-only",
      execution: "execute",
      callback: (token) => {
        console.warn("[captcha] turnstile solved", { len: token.length });
        solvedThisRun = true;
        onSolved({ type: "turnstile", token });
      },
      "before-interactive-callback": () => {
        console.warn("[captcha] turnstile interactive");
        overlayShown.value = true;
        interactiveEverShown = true;
      },
      "after-interactive-callback": () => {
        overlayShown.value = false;
      },
      "error-callback": (code) => {
        console.warn("[captcha] turnstile error", { code });
        failPrompt(`turnstile error: ${code ?? "unknown"}`);
      },
      "expired-callback": () => {
        console.warn("[captcha] turnstile expired");
      }
    });
    console.warn("[captcha] turnstile widget id", currentWidgetId);
    ts.execute(currentWidgetId);
  } else if (config.type === "smartcaptcha") {
    await loadScript(SMARTCAPTCHA_SRC);
    if (captcha.activeConfig.value !== active) return;
    const sc = window.smartCaptcha;
    if (!sc) throw new Error("smartCaptcha global missing after script load");
    currentType = "smartcaptcha";
    const widgetId = sc.render(container, {
      sitekey: config.siteKey,
      hl: smartCaptchaHl(locale.value),
      // Та же настройка, что у прод-лаунчера: тихая проверка на execute(),
      // без постоянного чекбокса. Шилд скрыт продуктовым решением —
      // уведомление об обработке данных живёт в другом месте продукта.
      invisible: true,
      hideShield: true,
      callback: (token) => {
        console.warn("[captcha] smartcaptcha solved", { len: token.length });
        solvedThisRun = true;
        onSolved({ type: "smartcaptcha", token });
      }
    });
    currentWidgetId = widgetId;
    sc.subscribe(widgetId, "challenge-visible", () => {
      console.warn("[captcha] challenge-visible");
      overlayShown.value = true;
      interactiveEverShown = true;
    });
    sc.subscribe(widgetId, "challenge-hidden", () => {
      console.warn("[captcha] challenge-hidden");
      overlayShown.value = false;
      setTimeout(() => {
        if (!solvedThisRun && currentWidgetId === widgetId) onCancel();
      }, 250);
    });
    sc.subscribe(widgetId, "network-error", () => {
      console.warn("[captcha] smartcaptcha network-error");
      failPrompt("smartcaptcha network error");
    });
    sc.subscribe(widgetId, "javascript-error", () => {
      console.warn("[captcha] smartcaptcha javascript-error");
      failPrompt("smartcaptcha javascript error");
    });
    sc.subscribe(widgetId, "token-expired", () => {
      console.warn("[captcha] smartcaptcha token-expired");
    });
    console.warn("[captcha] smartcaptcha widget id", widgetId);
    sc.execute(widgetId);
  }
}
function onSolved(solution) {
  destroyWidget();
  captcha.resolve({ kind: "solved", solution });
}
function onCancel() {
  console.warn("[captcha] cancelled unsolved", {
    type: currentType ?? "(none)",
    rendered: currentWidgetId !== void 0,
    interactiveShown: interactiveEverShown,
    elapsedMs: renderStartedAt > 0 ? Date.now() - renderStartedAt : -1
  });
  destroyWidget();
  captcha.resolve({ kind: "cancelled" });
}
watch([captcha.activeConfig, widgetContainerRef], async ([active, container]) => {
  if (!active || !container) return;
  try {
    await renderWidget(active, container);
  } catch (err) {
    if (captcha.activeConfig.value !== active) return;
    failPrompt(err instanceof Error ? err.message : String(err));
  }
});
onBeforeUnmount(() => {
  destroyWidget();
});
</script>

<template>
  <Teleport to="body">
    <div v-if="captcha.activeConfig.value" :key="0" :class="['overlay', { 'is-shown': overlayShown }]" @click.self="onCancel">
      <div class="backdrop" aria-hidden="true" />
      <div :class="['card', { ghost: isSmartCaptcha }]" role="dialog" aria-modal="true">
        <div ref="widgetContainerRef" class="widget" :style="isSmartCaptcha ? void 0 : { width: widgetSize.width + 'px', height: widgetSize.height + 'px' }" />
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay  {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  z-index: 100;
  -webkit-app-region: no-drag;
  user-select: auto;
  opacity: 0;
  pointer-events: none;
  transition: opacity 140ms ease;
}

.overlay.is-shown  {
  opacity: 1;
  pointer-events: auto;
}

.backdrop  {
  position: absolute;
  inset: 0;
  background: rgba(11, 11, 11, 0.8);
  backdrop-filter: blur(2.5px);
  pointer-events: none;
}

.card  {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 9px;
  background: var(--bg-primary-color);
  border: 1px solid var(--white-100);
  border-radius: 16px;
  overflow: hidden;
}

.card.ghost  {
  padding: 0;
  background: transparent;
  border: none;
  overflow: visible;
}

.widget  {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
  overflow: hidden;
  border-radius: 14px;
  background: var(--bg-primary-color);
  transition: width 180ms ease, height 180ms ease;
}

.widget :deep(iframe)  {
  pointer-events: auto !important;
  flex: 0 0 auto;
  width: 300px !important;
  height: 65px !important;
  background: var(--bg-primary-color) !important;
}
</style>
