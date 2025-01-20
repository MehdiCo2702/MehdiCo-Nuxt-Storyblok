<template>
  <div v-html="text"></div>
</template>

<script setup lang="ts">

const props = defineProps({ text: String });
</script>

<style scoped lang="scss">
:deep(h1) {
  @apply text-6xl font-bold text-base-content;
}

:deep(h2) {
  @apply text-5xl font-bold text-base-content;
}

:deep(h3) {
  @apply text-4xl font-bold text-base-content;
}

:deep(h4) {
  @apply text-3xl font-bold text-base-content;
}

:deep(h5) {
  @apply text-2xl font-bold text-base-content;
}

:deep(h6) {
  @apply text-xl font-bold text-base-content;
}

:deep(ol) {
  @apply list-decimal ml-8;
}

:deep(ul) {
  @apply list-disc ml-8;
}

:deep(blockquote) {
  @apply border-l-4 border-gray-300 pl-4 text-gray-600 italic;
}

:deep(a) {
  @apply text-blue-500 underline;
}

:deep(div) {
  @apply whitespace-pre-wrap; /* This will preserve white spaces and line breaks */
}

:deep(p:empty::before) {
  content: "\00a0"; /* This will add a non-breaking space to empty paragraphs */
}
</style>