<template>
  <div v-html="text"></div>
</template>

<script setup lang="ts">
defineProps({ text: String });
</script>

<style scoped lang="scss">
:deep(h1) {
  @apply font-bold text-base-content;
  font-size: 30px;
  line-height: 1.3;
  @media (min-width: 768px) { font-size: 40px; }
}

:deep(h2) {
  @apply font-bold text-base-content;
  font-size: 22px;
  line-height: 1.3;
  @media (min-width: 768px) { font-size: 26px; }
}

:deep(h3) {
  @apply font-bold text-base-content;
  font-size: 19px;
  line-height: 1.3;
  @media (min-width: 768px) { font-size: 22px; }
}

:deep(h4) {
  @apply font-bold text-base-content;
  font-size: 17px;
  line-height: 1.3;
  @media (min-width: 768px) { font-size: 18px; }
}

:deep(h5) {
  @apply font-bold text-base-content;
  font-size: 16px;
  line-height: 1.3;
  @media (min-width: 768px) { font-size: 17px; }
}

:deep(h6) {
  @apply font-bold text-base-content;
  font-size: 16px;
  line-height: 1.3;
  @media (min-width: 768px) { font-size: 16px; }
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