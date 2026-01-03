<script setup lang="ts">
defineProps<{
  blok: {
    label?: string
    link?: string
  }
}>()
</script>

<template>
  <NuxtLink 
    v-editable="blok" 
    :to="blok.link || '/'" 
    class="text-base-content hover:text-primary transition-colors"
  >
    {{ blok.label || 'Link' }}
  </NuxtLink>
</template>
