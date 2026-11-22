<script setup lang="ts">
// AGB and Impressum now have their own pages (/agb and /impressum); keep old links working
await navigateTo('/impressum', { redirectCode: 301 })
</script>

<template>
  <div />
</template>
