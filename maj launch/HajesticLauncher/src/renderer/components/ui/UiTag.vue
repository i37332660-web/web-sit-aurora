<script setup>
const props = defineProps({
  size: { default: "medium" },
  variant: { default: "accent" }
});
</script>

<template>
  <div :class="['ui-tag', [size, variant]]"><slot /></div>
</template>

<style scoped>
.ui-tag  {
  display: flex;
  background-color: var(--accent-color);
  border: 1px solid var(--white-100);
  border-radius: 6px;
  color: white;
  font-weight: 500;
}

.ui-tag.small  {
  padding: 1.5px 5px;
  font-size: 12px;
}

.ui-tag.medium  {
  padding: 4.5px 10px;
  line-height: 21px;
  font-size: 14px;
}

.ui-tag.tiny  {
  padding: 1.5px 5px;
  font-size: 10px;
  line-height: 15px;
  border-radius: 4px;
}

.ui-tag.danger  {
  background-color: rgba(255, 65, 65, 0.2);
  border-color: transparent;
  color: #fff;
  font-weight: 600;
}
</style>
