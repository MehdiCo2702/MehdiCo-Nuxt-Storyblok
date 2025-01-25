<template>
  <Html :data-theme="theme.current">
    <NuxtLayout>
      <SiteWebsiteIsWorkInProgress :showOverlay="showOverlay" @update:showOverlay="showOverlay = $event" />
      <NuxtPage :class="[
        showOverlay ? 'overflow-hidden fixed' : 'overflow-auto',
      ]" />
      <GuiFab />
      <GuiScrollToTop />
    </NuxtLayout>
  </Html>
</template>

<script setup lang="ts">
const theme = useThemeStore();
const showOverlay = ref(true);

const { $viewport } = useNuxtApp();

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
</script>