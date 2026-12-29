import { onBeforeUnmount, onMounted } from "vue";
import { useSoundStore } from "../stores/sound";

export const MAX_DEPTH = 8;

export function clickableControl(target) {
  const node = target instanceof Element ? target : null;
  if (!node || getComputedStyle(node).cursor !== "pointer") return null;
  let control = node;
  for (let depth = 0; depth < MAX_DEPTH; depth++) {
    const parent = control.parentElement;
    if (!parent || getComputedStyle(parent).cursor !== "pointer") break;
    control = parent;
  }
  return control.closest("[data-no-sound]") ? null : control;
}

export function useUiSounds() {
  const sound = useSoundStore();
  function onClick(e) {
    if (clickableControl(e.target)) sound.play("click");
  }
  function onMouseOver(e) {
    const entered = clickableControl(e.target);
    if (entered && clickableControl(e.relatedTarget) !== entered) sound.play("hover");
  }
  onMounted(() => {
    document.addEventListener("click", onClick, { capture: true, passive: true });
    document.addEventListener("mouseover", onMouseOver, { capture: true, passive: true });
  });
  onBeforeUnmount(() => {
    document.removeEventListener("click", onClick, { capture: true });
    document.removeEventListener("mouseover", onMouseOver, { capture: true });
  });
}
