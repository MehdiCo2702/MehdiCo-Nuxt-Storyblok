<!--
  Shared layout for the legal pages (Impressum, AGB, Datenschutz). Navbar and footer blocks are passed
  in by the page (see composables/useHomeChrome.ts); the slot holds the text. The typography below
  applies to static markup (Datenschutz) and to Storyblok rich text rendered with v-html (AGB,
  Impressum) alike.
-->
<template>
  <div>
    <div v-if="navbarBlok">
      <StoryblokComponent :blok="navbarBlok" />
    </div>

    <main class="px-6 py-3">
      <article class="bg-base-100 ring-1 ring-base-300 shadow p-4 sm:p-6 w-full h-auto rounded-lg">
        <div class="legal-body">
          <slot />
        </div>
      </article>
    </main>

    <div v-if="footerBlok" class="mt-12">
      <StoryblokComponent :blok="footerBlok" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  navbarBlok?: any
  footerBlok?: any
}>()
</script>

<style scoped lang="scss">
.legal-body {
  @apply max-w-3xl text-base-content leading-relaxed;

  :deep(h1) {
    @apply text-3xl sm:text-4xl font-bold mb-2;
  }

  :deep(h2) {
    @apply text-xl sm:text-2xl font-bold mt-10 mb-3;
  }

  :deep(h3) {
    @apply text-lg font-semibold mt-6 mb-2;
  }

  :deep(h4),
  :deep(h5),
  :deep(h6) {
    @apply font-semibold mt-4 mb-1;
  }

  :deep(p),
  :deep(address) {
    @apply mb-4;
  }

  // Storyblok editors often use empty paragraphs as spacers; spacing comes from the margins instead
  :deep(p:empty) {
    @apply hidden;
  }

  :deep(address) {
    @apply not-italic;
  }

  :deep(ul) {
    @apply list-disc ml-6 mb-4 space-y-1;
  }

  :deep(ol) {
    @apply list-decimal ml-6 mb-4 space-y-1;
  }

  :deep(a) {
    @apply text-primary underline break-words;
  }

  :deep(strong),
  :deep(b) {
    @apply font-semibold;
  }

  // Storyblok wraps heading text in <b>; keep the heading's own weight
  :deep(:is(h1, h2, h3, h4, h5, h6) :is(b, strong)) {
    font-weight: inherit;
  }

  :deep(hr) {
    @apply my-6 border-base-300;
  }

  :deep(.notice) {
    @apply border-l-4 border-primary pl-4;
  }
}
</style>
