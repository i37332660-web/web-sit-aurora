<script setup>
const props = defineProps({
  tone: {},
  label: {}
});
</script>

<template>
  <span :class="['ui-badge', `ui-badge--${tone ?? 'success'}`]">
    <slot>
      {{ label }}
    </slot>
  </span>
</template>

<style scoped>
.ui-badge  {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--white-100);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
}

.ui-badge--success  {
  background-color: var(--status-success-color);
}

.ui-badge--danger  {
  background-color: var(--status-danger-color);
}

.ui-badge--warning  {
  background-color: var(--status-warning-color);
}

.ui-badge--info  {
  background-color: var(--accent-color);
}

.ui-badge--neutral  {
  background-color: var(--bg-secondary-color);
}
</style>
