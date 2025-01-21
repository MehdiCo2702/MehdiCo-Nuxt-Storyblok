<template>
  <div v-editable="blok">
    <SectionContact v-if="blok.component === 'contact'" :contactProp="blok" />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ blok: any }>()
</script>