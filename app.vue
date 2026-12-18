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
    <!-- DSGVO cookie consent; client-only so cached/SSR HTML never depends on the visitor's cookie -->
    <ClientOnly>
      <SiteConsentBanner />
    </ClientOnly>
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
const showOverlay = ref(false);
const handleNotificationClose = notificationStore.closeNotification;
const { sendForm } = useFormHandler();

const { $viewport } = useNuxtApp();

async function fetchStories() {
  try {
    const { data: stories } = await storyblokApi.get('cdn/stories/', {
      version: 'published',
    });

    // Process fetched stories
    const mappedStories = stories.stories.map((story: Story) => ({
      name: story.name,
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
      loadingStore.setShowSuccess(true, 'Stories updated successfully.')
    } else {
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
      const element = document.getElementById(to.hash.slice(1));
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

<style>
h2.text-2xl.font-bold[class~="md:text-4xl"] {
  font-size: 22px;
  line-height: 1.3;
}
@media (min-width: 768px) {
  h2.text-2xl.font-bold[class~="md:text-4xl"] { font-size: 26px; }
}
</style>