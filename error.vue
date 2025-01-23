<script setup>
const props = defineProps({
  error: Object
})
</script>

<template>
  <div>
    <SiteErrorPage :error="error" />
  </div>
</template>
