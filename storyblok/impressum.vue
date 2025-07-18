<template>
    <div v-editable="blok">
        <SiteImpressum v-if="blok.component === 'impressum'" :blok="blok" />
    </div>
</template>

<script setup lang="ts">
defineProps<{ blok: any }>()
</script>