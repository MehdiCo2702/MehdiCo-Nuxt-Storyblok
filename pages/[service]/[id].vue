<script setup>
import { useRoute } from 'vue-router'

definePageMeta({
    layout: 'service',
})

const route = useRoute()
const { id } = route.params

// function reverseStandardizeTitle(title) {
//   return title
//     .replace(/ue/g, 'ü')
//     .replace(/oe/g, 'ö')
//     .replace(/ae/g, 'ä')
//     .replace(/ss/g, 'ß')
// }

// const originalId = reverseStandardizeTitle(id)

const story = await useAsyncStoryblok(id, { version: 'draft' })

</script>

<template>
  <div v-if="story">
    <StoryblokComponent :blok="story.content" />
    <SiteDynamicServiceInfo />
    <!-- {{ id }}
    <button @click="$router.back()">Back</button>
    <button @click="$router.push('/services/malerarbeiten')">Services</button> -->
  </div>
  <div v-else>
    <SiteErrorPage />
  </div>
</template>