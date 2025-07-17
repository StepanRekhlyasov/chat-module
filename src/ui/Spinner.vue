<template>
  <span class="loader" 
  :style="{ width: size + 'px', height: size + 'px', 
  borderWidth: size / 5 + 'px' }">
  </span>
</template>
<script setup lang="ts">
  withDefaults(defineProps<{
    size?: number,
  }>(), {
    size: 48,
  })
</script>
<style scoped lang="scss">
.loader {
  border-style: solid;
  border-color: var(--color-primary);
  border-bottom-color: var(--color-primary-light);
  border-radius: 50%;
  display: inline-block;
  box-sizing: border-box;
  animation: rotation 1s linear infinite;
  }

  @keyframes rotation {
  0% {
      transform: rotate(0deg);
  }
  100% {
      transform: rotate(360deg);
  }
  } 
</style>