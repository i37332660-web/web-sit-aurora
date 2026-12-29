<script setup>
import { useNotificationStore } from "../../stores/notifications";
import UiIcon from "./UiIcon.vue";

const store = useNotificationStore();
const ICON_FOR = {
  success: "done",
  error: "close",
  warning: "warning",
  info: "warning"
};
function onLeave(el, done) {
  const htmlEl = el;
  const rect = htmlEl.getBoundingClientRect();
  htmlEl.style.position = "fixed";
  htmlEl.style.top = `${rect.top.toString()}px`;
  htmlEl.style.left = `${rect.left.toString()}px`;
  htmlEl.style.width = `${rect.width.toString()}px`;
  requestAnimationFrame(() => {
    htmlEl.style.transition = "opacity 200ms ease, transform 220ms cubic-bezier(0.36, 0, 0.66, -0.56)";
    htmlEl.style.opacity = "0";
    htmlEl.style.transform = "translateY(10px) scale(0.97)";
    htmlEl.addEventListener("transitionend", done, { once: true });
  });
}
</script>

<template>
  <Teleport to="body">
    <TransitionGroup tag="div" name="toast" :class="['stack', { empty: !store.hasAny }]" @leave="onLeave">
      <div v-for="n in store.current" :key="n.id" :class="['notification', n.kind]" @click="store.dismiss(n.id)">
        <span :class="['icon', n.kind]">
          <UiIcon :name="ICON_FOR[n.kind]" class="toast-icon" />
        </span>
        <span class="text">{{ n.message }}</span>
      </div>
    </TransitionGroup>
  </Teleport>
</template>

<style scoped>
.stack  {
  position: fixed;
  bottom: 40px;
  left: calc(50% - 150px);
  width: 300px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
  z-index: 200;
  pointer-events: none;
}

.notification  {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  padding: 15px;
  border-radius: 8px;
  background-color: var(--bg-primary-color);
  border: 1px solid var(--white-100);
  pointer-events: auto;
  cursor: pointer;
}

.notification .icon  {
  width: 20px;
  height: 20px;
}

.notification .icon .toast-icon  {
  width: 100%;
  height: 100%;
  fill: currentColor;
}

.notification .icon.success  {
  color: var(--status-success-color);
}

.notification .icon.error  {
  color: var(--status-danger-color);
}

.notification .icon.warning  {
  color: var(--status-warning-color);
}

.notification .text  {
  color: white;
  line-height: 21px;
  font-weight: 500;
  width: 242px;
}

.toast-enter-active  {
  transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease;
}

.toast-enter-from  {
  opacity: 0;
  transform: translateY(16px) scale(0.97);
}

.toast-move  {
  transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
}
</style>
