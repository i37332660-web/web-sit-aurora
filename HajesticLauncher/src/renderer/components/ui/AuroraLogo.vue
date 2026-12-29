<script setup lang="ts">
withDefaults(defineProps<{ idMark?: boolean }>(), { idMark: false });
</script>

<template>
  <svg viewBox="0 0 160 54" xmlns="http://www.w3.org/2000/svg" role="img" :aria-label="idMark ? 'Aurora ID' : 'Aurora Launcher'">
    <path d="M5 45 21 9h8l16 36H34l-3-8H18l-3 8Zm16-16h7l-4-10Z" fill="#68d5ff" fill-rule="evenodd"/>
    <path d="M7 48h37" stroke="#9b8cff" stroke-width="2"/>
    <text x="50" y="30" fill="#f4f8fc" font-family="Arial, sans-serif" font-size="21" font-weight="800" letter-spacing="1">AURORA</text>
    <text x="51" y="43" fill="#68d5ff" font-family="Arial, sans-serif" font-size="9" font-weight="700" letter-spacing="2">{{ idMark ? 'ID' : 'LAUNCHER' }}</text>
  </svg>
</template>