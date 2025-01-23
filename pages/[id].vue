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

const story = await useAsyncStoryblok(id as any, { version: 'draft' })

function formatTitle(id: string): string {
  if (id.toLowerCase() === 'faq') {
    return 'FAQ';
  }
  return id.charAt(0).toUpperCase() + id.slice(1).toLowerCase();
}

const title = formatTitle(route.params.id as string);

useHead({
  title: `${title} - `,
})

</script>

<style>

</style>