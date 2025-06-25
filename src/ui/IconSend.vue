<template>
<svg width="40" height="41" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M36.6667 3.83334L18.3334 22.1667M36.6667 3.83334L25 37.1667L18.3334 22.1667M36.6667 3.83334L3.33337 15.5L18.3334 22.1667" :stroke="color" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</template>
<script setup lang="ts">
withDefaults(defineProps<{
  color?: string,
}>(),{
  color: 'var(--color-primary)',
})
</script>