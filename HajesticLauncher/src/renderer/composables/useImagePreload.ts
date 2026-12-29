import { onUnmounted, watch } from "vue";

export function useImagePreload(urls) {
  let held = [];
  watch(
    urls,
    (next) => {
      held = [];
      for (const url of next) {
        if (url === "") continue;
        const img = new Image();
        img.src = url;
        void img.decode().catch(() => {
        });
        held.push(img);
      }
    },
    { immediate: true }
  );
  onUnmounted(() => {
    held = [];
  });
}
