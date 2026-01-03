<template>
  <div v-if="story">
    <StoryblokComponent :blok="story.content" />
  </div>
  <div v-else>
    <SiteErrorPage />
  </div>
</template>

<script lang="ts" setup>

const route = useRoute()
const router = useRouter()
const { id } = route.params

function standardizeTitle(title: String | any) {
  return title
    .replace(/ü/g, 'ue')
    .replace(/ö/g, 'oe')
    .replace(/ä/g, 'ae')
    .replace(/ß/g, 'ss')
}

const standardizedId = standardizeTitle(id)

onMounted(() => {
  if (id !== standardizedId) {
    router.replace({ name: route.name, params: { ...route.params, id: standardizedId } })
  }
})

const config = useRuntimeConfig();
const version: 'published' | 'draft' | undefined = config.public.storyBlokVersion as 'published' | 'draft' | undefined;
const story = await useAsyncStoryblok(id as any, { version: version })

// Use Nuxt SEO with Storyblok data (includes OG Image generation)
useStoryblokSeo(story.value)

</script>

<style>

</style>