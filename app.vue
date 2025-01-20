<template>
  <Html :data-theme="theme.current">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </Html>
</template>

<script setup>
import { useThemeStore } from '~/stores/theme'
const theme = useThemeStore()

const { $viewport } = useNuxtApp()

watch($viewport.breakpoint, (newBreakpoint, oldBreakpoint) => {
  console.log('Breakpoint updated:', oldBreakpoint, '->', newBreakpoint)
})


// watch route changes. if route changes, scroll to top
const { $router } = useNuxtApp()
watch($router.currentRoute, () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
})

const router = useRouter()

// Listen to the navigation complete event
router.afterEach((to) => {
  if (to.hash) {
    setTimeout(() => {
      const element = document.querySelector(to.hash)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }, 500)
  }
})

</script>