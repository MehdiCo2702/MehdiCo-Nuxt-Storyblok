<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const { id } = route.params

function standardizeTitle(title: string) {
  return title
    .replace(/ü/g, 'ue')
    .replace(/ö/g, 'oe')
    .replace(/ä/g, 'ae')
    .replace(/ß/g, 'ss')
}

const standardizedId = standardizeTitle(id as string)

onMounted(() => {
  if (id !== standardizedId) {
    router.replace({ name: route.name, params: { ...route.params, id: standardizedId } })
  }
})

const config = useRuntimeConfig();
const version: 'published' | 'draft' | undefined = config.public.storyBlokVersion as 'published' | 'draft' | undefined;
const story = await useAsyncStoryblok(id as string, { version: version })

// Format title from ID to keep it clean and uniform
let formattedTitle = (typeof id === 'string' ? id.charAt(0).toUpperCase() + id.slice(1).toLowerCase() : '')

// Restore German umlauts
formattedTitle = formattedTitle
  .replace(/ae/g, 'ä')
  .replace(/oe/g, 'ö')
  .replace(/ue/g, 'ü')
  .replace(/Ae/g, 'Ä')
  .replace(/Oe/g, 'Ö')
  .replace(/Ue/g, 'Ü')

if (story.value && story.value.content && !story.value.content.seo_title) {
  story.value.content.seo_title = formattedTitle
}

useStoryblokSeo(story.value)
</script>

<template>
  <div v-if="story">
    <StoryblokComponent :blok="story.content" />
  </div>
  <div v-else>
    <SiteErrorPage />
  </div>
</template>