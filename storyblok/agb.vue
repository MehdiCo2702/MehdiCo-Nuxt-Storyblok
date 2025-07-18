<template>
    <div v-editable="blok">
        <SiteAgb v-if="blok.component === 'agb'" :blok="blok" />
    </div>
</template>

<script setup lang="ts">
defineProps<{ blok: any }>()
</script>