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

const title = (typeof route.params.id === 'string' ? route.params.id.charAt(0).toUpperCase() + route.params.id.slice(1).toLowerCase() : '')

useHead({
  title: `${title} - `,
})
</script>

<template>
  <div v-if="story">
    <StoryblokComponent :blok="story.content" />
  </div>
  <div v-else>
    <SiteErrorPage />
  </div>
</template>