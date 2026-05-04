<template>
  <div v-if="story">
    <div v-if="navbarBlok">
      <StoryblokComponent :blok="navbarBlok" />
    </div>

    <main class="px-6 py-12 sm:py-16">
      <section class="mx-auto max-w-4xl bg-base-100 ring-1 ring-base-300 shadow 
        p-4 sm:p-6 w-full h-auto rounded-lg hover:shadow-lg
        transition-shadow duration-300 hover:ring-2
        hover:ring-info ring-opacity-50">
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
const version: 'published' | 'draft' | undefined = config.public.storyBlokVersion as 'published' | 'draft' | undefined
const story = await useAsyncStoryblok('ueber-uns', { version })

const navbarBlok = story?.value.content?.navBar?.[0]
const ueberUnsBlok = story?.value.content?.body?.find((blok: any) => blok.component === 'ueberUns' || blok.component === 'ueber-uns')
const footerBlok = story?.value.content?.footer?.[0]

useStoryblokSeo(story.value)
</script>