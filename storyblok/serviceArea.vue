<template>
    <div v-editable="blok">
        <SectionServiceAreas v-if="blok.component === 'serviceArea'" :blok="blok" />
    </div>
</template>

<script setup lang="ts">

const props = defineProps<{ blok: any }>()

</script>