<script setup lang="ts">
const story = await useAsyncStoryblok('home', { version: 'draft' },
{ customParent: 'https://app.storyblok.com' })

useHead({
  title: 'Home - ',
})

</script>

<template>
  <StoryblokComponent v-if="story" :blok="story.content" />
</template>
