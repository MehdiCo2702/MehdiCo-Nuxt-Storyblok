<template>
  <div>
    <div v-if="navbarBlok">
      <StoryblokComponent :blok="navbarBlok" />
    </div>

    <main class="px-6 py-3">
      <article class="bg-base-100 ring-1 ring-base-300 shadow p-4 sm:p-6 w-full h-auto rounded-lg">
        <SiteDatenschutz />
      </article>
    </main>

    <div v-if="footerBlok" class="mt-12">
      <StoryblokComponent :blok="footerBlok" />
    </div>
  </div>
</template>

<script setup lang="ts">
// The privacy policy text lives in components/Site/datenschutz.vue; navbar and footer are
// maintained in Storyblok on the home story.
const config = useRuntimeConfig()
const version = config.public.storyBlokVersion as 'published' | 'draft' | undefined
const home = await useAsyncStoryblok('home', { version })

const navbarBlok = computed(() => home.value?.content?.navBar?.[0])
const footerBlok = computed(() => home.value?.content?.footer?.[0])

const title = 'Datenschutzerklärung'
const description = 'Datenschutzerklärung von MehdiCo: welche personenbezogenen Daten wir auf mehdi-co.com verarbeiten, zu welchem Zweck und welche Rechte Sie haben.'
const canonicalUrl = `${String(useSiteConfig().url || '').replace(/\/+$/, '')}/datenschutz`

defineOgImage({ component: 'MehdiCo', props: { title, description } })
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: canonicalUrl,
})
useHead({ link: [{ rel: 'canonical', href: canonicalUrl }] })
</script>
