<script setup>
import { cachedAsset, cdn } from "../../../utils/cdn";

const phoneSrc = cachedAsset(cdn("ASSET", "img/launcher/authenticator-phone.webp"));
</script>

<template>
  <div class="auth-phone">
    <div class="auth-phone__clip"><img :src="phoneSrc" alt="" /></div>
  </div>
</template>

<style scoped>
.auth-phone  {
  position: relative;
  flex: 0 0 auto;
  width: 76px;
  height: 142px;
  border-radius: 5px;
  overflow: hidden;
}

.auth-phone__clip  {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 11.84%;
  right: 10.53%;
  overflow: hidden;
}

.auth-phone__clip img  {
  position: absolute;
  top: -36.32%;
  left: -244%;
  width: 461.54%;
  height: 145.91%;
  max-width: none;
  display: block;
}
</style>
