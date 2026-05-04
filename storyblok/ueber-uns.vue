<template>
  <div v-editable="blok">
    <SiteUeberUns v-if="blok.component === 'ueber-uns'" :blok="blok" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ blok: any }>()
</script>