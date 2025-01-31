<script setup lang="ts">
const config = useRuntimeConfig();
const version: 'published' | 'draft' | undefined = config.public.storyBlokVersion as 'published' | 'draft' | undefined;
const story = await useAsyncStoryblok('home', { version: version })

useHead({
  title: 'Home - ',
})

</script>

<template>
  <StoryblokComponent v-if="story" :blok="story.content" />
</template>
