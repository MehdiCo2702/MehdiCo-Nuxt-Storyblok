<template>
  <div v-html="html" />
</template>

<script lang="ts" setup>
const props = defineProps<{
  blok: any;
}>();

// Styled by SiteLegalPage; headings normalised so the page has exactly one <h1>
const html = computed(() => normalizeLegalHeadings(renderRichText(props.blok?.richTextField) || '', 'Allgemeine Geschäftsbedingungen (AGB)'));
</script>
