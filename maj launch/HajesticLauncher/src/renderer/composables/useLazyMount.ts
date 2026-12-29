import { onBeforeUnmount, onMounted, ref } from "vue";

export function useLazyMount(opts = {}) {
  const el = /* @__PURE__ */ ref(null);
  const isVisible = /* @__PURE__ */ ref(opts.eager ?? false);
  let observer = null;
  onMounted(() => {
    if (isVisible.value) return;
    if (!el.value) return;
    if (typeof IntersectionObserver === "undefined") {
      isVisible.value = true;
      return;
    }
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            isVisible.value = true;
            observer?.disconnect();
            observer = null;
            return;
          }
        }
      },
      {
        rootMargin: opts.rootMargin ?? "50px",
        threshold: opts.threshold ?? 0
      }
    );
    observer.observe(el.value);
  });
  onBeforeUnmount(() => {
    observer?.disconnect();
    observer = null;
  });
  return { el, isVisible };
}
