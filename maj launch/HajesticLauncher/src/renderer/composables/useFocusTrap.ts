import { onBeforeUnmount, onMounted, watch } from "vue";

export const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

export const trapStack = [];

export function useFocusTrap(container) {
  watch(
    container,
    (el) => {
      const idx = trapStack.indexOf(container);
      if (el !== null && idx === -1) trapStack.push(container);
      else if (el === null && idx !== -1) trapStack.splice(idx, 1);
    },
    { immediate: true, flush: "post" }
  );
  function onKeydown(e) {
    if (e.key !== "Tab") return;
    if (trapStack[trapStack.length - 1] !== container) return;
    const root = container.value;
    if (root === null) return;
    const focusables = Array.from(root.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (el) => el.offsetParent !== null
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (first === void 0 || last === void 0) {
      e.preventDefault();
      return;
    }
    const active = document.activeElement;
    if (!(active instanceof HTMLElement) || !root.contains(active)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
      return;
    }
    if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    } else if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    }
  }
  onMounted(() => {
    document.addEventListener("keydown", onKeydown, true);
  });
  onBeforeUnmount(() => {
    document.removeEventListener("keydown", onKeydown, true);
    const idx = trapStack.indexOf(container);
    if (idx !== -1) trapStack.splice(idx, 1);
  });
}
