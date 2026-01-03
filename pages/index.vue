<script setup lang="ts">
const config = useRuntimeConfig();
const version: 'published' | 'draft' | undefined = config.public.storyBlokVersion as 'published' | 'draft' | undefined;
const story = await useAsyncStoryblok('home', { version: version })

// Use Nuxt SEO with Storyblok data (includes OG Image generation)
useStoryblokSeo(story.value)

</script>

<template>
  <StoryblokComponent v-if="story" :blok="story.content" />
</template>
