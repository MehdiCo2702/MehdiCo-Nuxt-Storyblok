<script setup lang="ts">
defineProps<{
  blok: {
    text?: string
    link?: string
    style?: string
  }
}>()
</script>

<template>
  <a 
    v-editable="blok" 
    :href="blok.link || '#'" 
    class="btn btn-primary"
  >
    {{ blok.text || 'Click here' }}
  </a>
</template>
