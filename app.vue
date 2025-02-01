<!-- ./app.vue -->
<template>
  <Html :data-theme="theme.current" :class="[
    showOverlay ? 'no-scroll' : '',
    { 'no-scroll': isNotifVisible }
  ]">
  <NuxtLayout>
    <SiteWebsiteIsWorkInProgress :showOverlay="showOverlay" @update:showOverlay="showOverlay = $event" />
    <GuiNotificationCard :onClose="handleNotificationClose" :onRetry="sendForm" />
    <NuxtPage />
    <!-- <NuxtPage /> -->
    <GuiFab />
    <GuiScrollToTop />
    <!-- <SiteFetchingData 
        :isFetching="loadingStore.isLoading" 
        :fetchComplete="loadingStore.isLoaded || !loadingStore.isLoading"
        :showSuccess="loadingStore.showSuccess"
        :showError="loadingStore.showError"
        :errorMessage="loadingStore.errorMessage"
      /> -->
    <GuiMobileNavigation class="md:hidden" :navMenuItems="storiesStore.combinedStories" />
  </NuxtLayout>

  </Html>
</template>

<script setup lang="ts">
import type { Story } from '~/stores/stories';

const theme = useThemeStore();
const storyblokApi = useStoryblokApi();
const storiesStore = useStoriesStore();
const loadingStore = useLoadingStore();
const navigationStore = useNavigationMenuStore()
const notificationStore = useNotificationStore();

navigationStore.setSide('left')
navigationStore.setAnimationType('push')
const showOverlay = ref(true);
const handleNotificationClose = notificationStore.closeNotification;
const { sendForm } = useFormHandler();

const { $viewport } = useNuxtApp();

async function fetchStories() {
  try {
    const { data: stories } = await storyblokApi.get('cdn/stories/', {
      version: 'draft',
    });

    // console.log('Fetched stories:', stories.stories[2]);
    // find story with name home (dont mind the case) and console log it
    // const homeStory = stories.stories.find((story: Story) => story.slug.toLowerCase() === 'home');
    // storiesStore.updateHomeStory(homeStory);

    // Process fetched stories
    const mappedStories = stories.stories.map((story: Story) => ({
      slug: story.slug,
      path: story.path,
      tag_list: story.tag_list,
    }));

    // Get local stories
    const localStories = storiesStore.getStories;

    // Determine stories to add and remove
    const storiesToAdd = mappedStories.filter((story: Story) => {
      const localStory = localStories.find(local => local.slug === story.slug);
      return !localStory ||
        localStory.path !== story.path ||
        JSON.stringify(localStory.tag_list) !== JSON.stringify(story.tag_list);
    });
    const storiesToRemove = localStories.filter((localStory: Story) => {
      return !mappedStories.some((story: Story) => story.slug === localStory.slug);
    });

    // Update store and trigger UI changes
    if (storiesToAdd.length > 0 || storiesToRemove.length > 0) {
      await storiesStore.updateStoriesState(mappedStories)
      loadingStore.setLoading(false);
      console.log('Stories updated');
      loadingStore.setShowSuccess(true, 'Stories updated successfully.')
    } else {
      console.log('No changes in stories');
      loadingStore.setLoading(false)
    }
  } catch (error) {
    console.error('Failed to fetch stories:', error);
    loadingStore.setLoading(false)
    loadingStore.setShowError(true, error ? String(error) : 'Failed to fetch stories.')
  }
}

watch($viewport.breakpoint, (newBreakpoint, oldBreakpoint) => {
  console.log('Breakpoint updated:', oldBreakpoint, '->', newBreakpoint);
});

// watch route changes. if route changes, scroll to top
const { $router } = useNuxtApp();
watch($router.currentRoute, () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});

const router = useRouter();

// Listen to the navigation complete event
router.afterEach((to) => {
  if (to.hash) {
    setTimeout(() => {
      const element = document.querySelector(to.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 500);
  }
});

const isNotifVisible = ref(false);

// Watch for changes in notification visibility
watch(() => notificationStore.isVisible, (isVisible) => {
  if (isVisible) {
    isNotifVisible.value = true;
  } else {
    isNotifVisible.value = false;
  }
});

onMounted(async () => {
  await fetchStories();

});
</script>

<style lang="scss" scoped></style>