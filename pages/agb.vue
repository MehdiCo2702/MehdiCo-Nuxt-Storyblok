<template>
  <SiteLegalPage :navbar-blok="navbarBlok" :footer-blok="footerBlok">
    <StoryblokComponent :blok="blok" />
  </SiteLegalPage>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const version = import.meta.dev && config.public.storyBlokVersion === 'draft' ? 'draft' : 'published'

// Prefer a dedicated "agb" story; until it exists, use the AGB block of the combined legacy story
const story = await useAsyncStoryblok('agb', { version })
const legacy = story.value ? undefined : await useAsyncStoryblok(LEGACY_LEGAL_STORY, { version })
const blok = computed(() => findBodyBlok(story.value ?? legacy?.value, 'agb'))

if (!blok.value) {
  throw createError({ statusCode: 404, statusMessage: 'Seite nicht gefunden', fatal: true })
}

const { navbarBlok, footerBlok } = await useHomeChrome()

usePageSeo({
  path: '/agb',
  title: 'Allgemeine Geschäftsbedingungen (AGB)',
  description: 'Allgemeine Geschäftsbedingungen von MehdiCo für Handwerks-, Renovierungs- und Umzugsleistungen in Berlin und Brandenburg.',
})
</script>
