<script setup>
const props = defineProps({
  error: Object
})

useHead({
  title: props.error?.statusCode === 404 ? 'Seite nicht gefunden' : 'Fehler',
})
useSeoMeta({
  robots: 'noindex, follow',
})
</script>

<template>
  <div>
    <SiteErrorPage :error="error" />
  </div>
</template>
