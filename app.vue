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
const { allAccepted } = useConsent();
const { gtag } = useGtag();
function measureContactClick(event: MouseEvent) {
  if (!allAccepted.value || !(event.target instanceof Element)) return;
  const link = event.target.closest('a');
  if (!link || document.querySelector('script[src*="/gtm.js?"]')) return;
  const action = link.protocol === 'tel:' ? 'click_phone'
    : link.protocol === 'mailto:' ? 'click_email'
    : link.protocol === 'whatsapp:' || /(^|\.)(wa\.me|whatsapp\.com)$/i.test(link.hostname) ? 'click_whatsapp'
    : null;
  if (action) gtag('event', action, { send_to: 'G-MY80RDWG5N' });
}
onMounted(() => document.addEventListener('click', measureContactClick, true));
onBeforeUnmount(() => document.removeEventListener('click', measureContactClick, true));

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

// Wait for the destination page and its Storyblok blocks before scrolling.
const router = useRouter();
let cancelAnchor = () => {};

function scrollToAnchor(hash: string) {
  cancelAnchor();
  if (!hash || hash === '#') return;
  const path = location.pathname;
  const id = hash.slice(1);
  let frame = 0;
  let attempts = 0;
  const findSection = () => {
    if (location.pathname !== path) return;
    const target = document.getElementById(id);
    if (!target && ++attempts < 180) {
      frame = requestAnimationFrame(findSection);
      return;
    }
    if (!target) return;
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
    history.replaceState(history.state, '', hash);
  };
  frame = requestAnimationFrame(findSection);
  cancelAnchor = () => cancelAnimationFrame(frame);
}

function handleContactAnchor(event: MouseEvent) {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  if (!link || link.target === '_blank') return;
  const url = new URL(link.href, location.href);
  if (!['mehdi-co.com', 'www.mehdi-co.com', location.host].includes(url.host) ||
      url.pathname !== '/' || url.search || url.hash !== '#contact') return;
  event.preventDefault();
  // Let the service card persist the selected service during the bubbling phase.
  queueMicrotask(async () => {
    if (location.pathname !== '/') await router.push('/#contact');
    await nextTick();
    scrollToAnchor('#contact');
  });
}

if (import.meta.client) {
  const removeHook = router.afterEach((to, _from, failure) => {
    if (failure) return;
    cancelAnchor();
    if (to.hash) scrollToAnchor(to.hash);
  });
  const initialHash = location.hash;
  onMounted(() => {
    document.addEventListener('click', handleContactAnchor, true);
    if (initialHash) scrollToAnchor(initialHash);
  });
  onBeforeUnmount(() => {
    cancelAnchor();
    removeHook();
    document.removeEventListener('click', handleContactAnchor, true);
  });
}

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
#contact { scroll-margin-top: 5rem; }
h2.text-2xl.font-bold[class~="md:text-4xl"] {
  font-size: 22px;
  line-height: 1.3;
}
@media (min-width: 768px) {
  h2.text-2xl.font-bold[class~="md:text-4xl"] { font-size: 26px; }
}
/* Keep body copy and actions readable on the light corporate theme. */
html[data-theme="corporate"] section.relative > div.h-full > p.text-sm.max-w-sm[class~="text-base-content/80"],
html[data-theme="corporate"] :is(#services, #contact, #consulting, footer) [class*="text-base-content/"] {
  color: #263445;
}
html[data-theme="corporate"] :is(.btn-primary, #landing .btn-info):not(.btn-outline):not(:disabled) {
  color: white;
  background-color: #174e94;
  border-color: #174e94;
}
html[data-theme="corporate"] #landing .btn-success {
  color: white;
  background-color: #096644;
  border-color: #096644;
}
html[data-theme="corporate"] :is(.btn-primary.btn-outline, .link-primary):not(:hover) {
  color: #174e94;
  border-color: #174e94;
}
html[data-theme="corporate"] .btn-primary.btn-outline:hover {
  background-color: #174e94;
  color: white;
}
html[data-theme="corporate"] .brand-text {
  background: none;
  color: #263445;
  -webkit-text-fill-color: currentColor;
}
html .logo-container .mc-mark.icon-shake { animation: none; }
:where(a, button, input, select, textarea):focus-visible {
  outline: 3px solid #1555a4;
  outline-offset: 3px;
  box-shadow: 0 0 0 3px white;
}
</style>
