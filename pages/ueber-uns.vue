<template>
  <div v-if="story">
    <div v-if="navbarBlok">
      <StoryblokComponent :blok="navbarBlok" />
    </div>

    <main class="px-6 py-12 sm:py-16">
      <section class="mx-auto bg-base-100 p-4 sm:p-6 w-full h-auto">
        <SiteUeberUns v-if="ueberUnsBlok" :blok="ueberUnsBlok" />
      </section>
    </main>

    <div v-if="footerBlok" class="mt-12">
      <StoryblokComponent :blok="footerBlok" />
    </div>
  </div>

  <div v-else>
    <SiteErrorPage />
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const version: 'published' | 'draft' | undefined = import.meta.dev && config.public.storyBlokVersion === 'draft' ? 'draft' : 'published'
const story = await useAsyncStoryblok('ueber-uns', { version })

if (!story.value) {
  throw createError({ statusCode: 404, statusMessage: 'Seite nicht gefunden', fatal: true })
}

const navbarBlok = story?.value.content?.navBar?.[0]
const ueberUnsBlok = story?.value.content?.body?.find((blok: any) => blok.component === 'ueberUns' || blok.component === 'ueber-uns')
const footerBlok = story?.value.content?.footer?.[0]

useStoryblokSeo(story.value)
</script>