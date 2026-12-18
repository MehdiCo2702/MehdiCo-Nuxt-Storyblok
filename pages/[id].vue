<template>
  <div v-if="story">
    <StoryblokComponent :blok="story.content" />
  </div>
</template>

<script lang="ts" setup>
const route = useRoute()
const config = useRuntimeConfig()
const version = import.meta.dev && config.public.storyBlokVersion === 'draft' ? 'draft' : 'published'

const slug = normalizeSlug(String(route.params.id))
const story = await useAsyncStoryblok(slug, { version })

if (!story.value) {
  throw createError({ statusCode: 404, statusMessage: 'Seite nicht gefunden', fatal: true })
}

// One public URL per page: /home -> /, /kuechenmontage -> /service/kuechenmontage, /Über-uns -> /ueber-uns ...
const storyPath = getStoryPath(story.value)
if (route.path !== storyPath) {
  await navigateTo(storyPath, { redirectCode: 301 })
}

useStoryblokSeo(story.value, { path: storyPath })
</script>
