<template>
    <div v-editable="blok">
        <SectionServices v-if="blok.component === 'services'" :blok="blok" />
    </div>
</template>

<script setup lang="ts">

const props = defineProps<{ blok: any }>()

</script>