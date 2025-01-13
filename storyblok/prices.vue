<template>
  <div v-editable="blok">
    <SectionPrices v-if="blok.component === 'prices'" :pricesProp="blok" />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ blok: any }>()
</script>