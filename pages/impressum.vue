<template>
  <SiteLegalPage :navbar-blok="navbarBlok" :footer-blok="footerBlok">
    <StoryblokComponent :blok="blok" />
  </SiteLegalPage>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const version = import.meta.dev && config.public.storyBlokVersion === 'draft' ? 'draft' : 'published'

// Prefer a dedicated "impressum" story; until it exists, use the Impressum block of the combined legacy story
const story = await useAsyncStoryblok('impressum', { version })
const legacy = story.value ? undefined : await useAsyncStoryblok(LEGACY_LEGAL_STORY, { version })
const blok = computed(() => findBodyBlok(story.value ?? legacy?.value, 'impressum'))

if (!blok.value) {
  throw createError({ statusCode: 404, statusMessage: 'Seite nicht gefunden', fatal: true })
}

const { navbarBlok, footerBlok } = await useHomeChrome()

usePageSeo({
  path: '/impressum',
  title: 'Impressum',
  description: 'Impressum von MehdiCo, Inhaber Fadel Mehdi: Anschrift und Kontaktdaten. Klixstraße 33b, 13403 Berlin.',
})
</script>
