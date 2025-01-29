<template>
  <div class="relative w-full min-h-screen">
    <NuxtLoadingIndicator />
    <div>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Story } from '~/stores/stories';

const storiesStore = useStoriesStore();
const storyblokApi = useStoryblokApi();

onMounted(async () => {
  try {
    const { data: stories } = await storyblokApi.get('cdn/stories/', {
      version: 'draft',
    });

    const mappedStories = stories.stories.map((story: Story) => ({
      slug: story.slug,
      path: story.path,
      tag_list: story.tag_list,
    }));

    const localStories = storiesStore.getStories;

    const storiesToAdd = mappedStories.filter((story: Story) => {
      const localStory = localStories.find(local => local.slug === story.slug);
      return !localStory || localStory.path !== story.path || JSON.stringify(localStory.tag_list) !== JSON.stringify(story.tag_list);
    });

    const storiesToRemove = localStories.filter((localStory: Story) => {
      return !mappedStories.some((story: Story) => story.slug === localStory.slug);
    });

    if (storiesToAdd.length > 0 || storiesToRemove.length > 0) {
      storiesStore.updateStoriesState(mappedStories);
      console.log('Stories updated');
    } else {
      console.log('No changes in stories');
    }
  } catch (error) {
    console.error('Failed to fetch stories:', error);
  }
});
</script>