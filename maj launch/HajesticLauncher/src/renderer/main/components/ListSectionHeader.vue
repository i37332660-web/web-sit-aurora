<script setup>
import UiIcon from "../../components/ui/UiIcon.vue";

const props = defineProps({
  icon: {},
  title: {},
  subtitle: {}
});
</script>

<template>
  <header>
    <h3>
      <UiIcon :name="icon" />
      <span>{{ title }}</span>
    </h3>
    <p>{{ subtitle }}</p>
  </header>
  <div class="divider" />
  <div class="control"><slot /></div>
</template>

<style scoped>
header  {
  display: flex;
  flex-direction: column;
  padding: 30px 30px 0 30px;
  gap: 5px;
}

header h3  {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 5px;
}

header h3 .ui-icon  {
  width: 20px;
  height: 20px;
  fill: var(--accent-color);
}

header h3 span  {
  line-height: 24px;
  font-size: 16px;
  font-weight: 500;
  color: white;
}

header p  {
  font-size: 14px;
  line-height: 21px;
  color: var(--white-500);
  font-weight: 500;
}

.divider  {
  display: flex;
  height: 1px;
  width: 100%;
  margin: 15px 0;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.1) 50%, rgba(255, 255, 255, 0) 100%);
}

.control  {
  height: 50px;
  display: flex;
  flex-direction: row;
  gap: 10px;
  padding: 0 30px;
  z-index: 10;
}
</style>
