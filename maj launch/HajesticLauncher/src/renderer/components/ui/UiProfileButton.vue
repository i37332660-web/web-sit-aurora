<script setup>
import UiIcon from "./UiIcon.vue";
import UiImage from "./UiImage.vue";

const props = defineProps({
  nickname: {},
  avatar: {},
  active: { type: Boolean }
});
</script>

<template>
  <button type="button" :class="['ui-profile-button', { 'is-active': active }]">
    <UiImage v-if="avatar" :key="0" :src="avatar" :alt="nickname" class="avatar" radius="50%" />
    <div v-else :key="1" class="avatar avatar--placeholder" aria-hidden="true">
      <UiIcon name="user" class="avatar__fallback" />
    </div>
    <span class="nick">{{ nickname }}</span>
    <UiIcon name="arrow-right" class="pb-arrow" />
  </button>
</template>

<style scoped>
.ui-profile-button  {
  width: 100%;
  padding: 13px 15px;
  display: flex;
  flex-direction: row;
  align-items: center;
  border: none;
  border-top: 1px solid var(--white-100);
  background-color: var(--bg-secondary-color);
  cursor: pointer;
  transition: background-color 0.2s ease;
  text-align: left;
}

.ui-profile-button .avatar  {
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  overflow: hidden;
}

.ui-profile-button .avatar--placeholder  {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--surface-color);
}

.ui-profile-button .avatar__fallback  {
  width: 16px;
  height: 16px;
  fill: var(--white-500);
}

.ui-profile-button .nick  {
  flex: 1;
  min-width: 0;
  margin-left: 5px;
  font-size: 14px;
  color: white;
  line-height: 21px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-profile-button .pb-arrow  {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  margin-left: auto;
  fill: var(--white-500);
  transition: fill 0.2s ease;
}

.ui-profile-button:focus-visible  {
  border-radius: 10px;
  outline-offset: -4px;
}

.ui-profile-button:hover  {
  background-color: var(--surface-color);
}

.ui-profile-button:hover .pb-arrow  {
  fill: white;
}

.ui-profile-button.is-active  {
  background-color: var(--surface-color);
}

.ui-profile-button.is-active .pb-arrow  {
  fill: var(--accent-color);
}
</style>
