<script setup lang="ts">
const config = useRuntimeConfig();
const version: 'published' | 'draft' | undefined = import.meta.dev && config.public.storyBlokVersion === 'draft' ? 'draft' : 'published';
const story = await useAsyncStoryblok('home', { version: version })

// Use Nuxt SEO with Storyblok data (includes OG Image generation)
useStoryblokSeo(story.value)

</script>

<template>
  <StoryblokComponent v-if="story" :blok="story.content" />
</template>
