import { onBeforeUnmount, onMounted, ref } from "vue";

export function useGridFillCount(container, opts) {
  const count = ref(8);
  let observer = null;
  function recompute() {
    const el = container.value;
    if (el === null) return;
    const cols = Math.max(
      1,
      Math.floor((el.clientWidth + opts.gap) / (opts.minColWidth + opts.gap))
    );
    const rows = Math.max(
      1,
      Math.ceil((el.clientHeight + opts.gap) / (opts.rowHeight + opts.gap)) + 1
    );
    count.value = cols * rows;
  }
  onMounted(() => {
    recompute();
    observer = new ResizeObserver(recompute);
    if (container.value !== null) observer.observe(container.value);
  });
  onBeforeUnmount(() => {
    observer?.disconnect();
    observer = null;
  });
  return count;
}
