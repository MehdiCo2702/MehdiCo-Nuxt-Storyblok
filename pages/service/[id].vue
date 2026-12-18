<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const version = import.meta.dev && config.public.storyBlokVersion === 'draft' ? 'draft' : 'published'

const slug = normalizeSlug(String(route.params.id))
const story = await useAsyncStoryblok(slug, { version })

if (!story.value) {
  throw createError({ statusCode: 404, statusMessage: 'Seite nicht gefunden', fatal: true })
}

// One public URL per page: /service/Küchenmontage, /service/faq etc. are 301-redirected
const storyPath = getStoryPath(story.value)
if (route.path !== storyPath) {
  await navigateTo(storyPath, { redirectCode: 301 })
}

// Used only when the story has no seo_title in Storyblok
const name = String(story.value.name || slug)
const fallbackTitle = `${name.charAt(0).toUpperCase()}${name.slice(1)} in Berlin`

useStoryblokSeo(story.value, { path: storyPath, fallbackTitle })
</script>

<template>
  <div v-if="story">
    <StoryblokComponent :blok="story.content" />
  </div>
</template>
