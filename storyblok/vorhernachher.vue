<template>
    <div v-editable="blok">
        <SectionBeforeAfter v-if="blok.component === 'vorhernachher'" :blok="blok" />
    </div>
</template>

<script setup lang="ts">

const props = defineProps<{ blok: any }>()

</script>