<script setup>
// import type { NuxtError } from '#app'

// const props = defineProps({
//   error: Object as () => NuxtError
// })

const props = defineProps({
  error: Object
})
</script>

<template>
  <div>
    <SiteErrorPage :error="error" />
  </div>
</template>
