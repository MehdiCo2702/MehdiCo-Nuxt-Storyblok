<template>
  <div :class="['mobile-navigation', { 'is-open': isOpen }]">
    
    <!-- <button @click="toggleMenu" class="menu-toggle" :aria-expanded="isOpen" aria-controls="mobile-menu">
      <slot name="toggle-icon">
        <span class="sr-only">Toggle menu</span>
        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
        </svg>
      </slot>
    </button> -->

    <nav
      id="mobile-menu"
      ref="mobileMenuRef"
      :class="[
        'mobile-menu',
        `animation-${animationType}`,
        `orientation-${orientation}`,
        sideClass // <-- New
      ]"
    >

      <div class="flex p-4">
        <div class="flex flex-row items-center gap-2">
          <SiteThemeSwitch />
          <p class="text-sm text-base-content font-medium">

            {{ theme.isDark ? 'Dunkel' : 'Hell' }}

          </p>
        </div>
      </div>

      <!-- horizontal seperator -->
      <div class="border-t border-base-300 my-4"></div>

      <ul class="menu-items">
        <li v-for="page in navMenuItems" :key="page.slug">
          <NuxtLink v-if="!page.nested" :to="page.path" @click="closeMenu"
            class="btn btn-block btn-text justify-normal">
            {{ page.slug === 'faq' ? 'FAQ' : capitalize(page.slug) }}
          </NuxtLink>
          <template v-else>
            <GuiCategoryDropdown :title="capitalize(page.slug)"
              :items="page.stories?.map(story => ({ slug: story.slug, label: capitalize(story.slug) })) || []"
              :close-menu="closeMenu" />
          </template>
        </li>

      </ul>

      <slot name="search">
        <!-- Add search component here if needed -->
      </slot>
    </nav>

    <div
      v-if="isOpen"
      :class="['overlay', !isOpen ? 'hidden' : '']"
      @click="toggleMenu"
      aria-hidden="true"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { SiteThemeSwitch } from '#components';
import anime from 'animejs'
import { capitalize } from 'vue';
import type { Story } from '~/stores/stories'

const props = defineProps<{
  navMenuItems: Story[] | undefined
}>()

const theme = useThemeStore()
const navigationStore = useNavigationMenuStore()
const mobileMenuRef = ref<HTMLElement | null>(null)

const isOpen = computed(() => navigationStore.isOpen)
const animationType = computed(() => navigationStore.animationType)
const orientation = computed(() => navigationStore.orientation)
const side = computed(() => navigationStore.side)
const sideClass = computed(() => (side.value === 'right' ? 'menu-right' : 'menu-left'))

const toggleMenu = () => {
  navigationStore.toggleMenu()
}

const closeMenu = () => {
  navigationStore.closeMenu()
}

onMounted(() => {
  if (mobileMenuRef.value) {
    anime({
      targets: mobileMenuRef.value,
      translateX: isOpen.value
        ? '0%'
        : side.value === 'left'
          ? '-100%'
          : '100%',
      duration: 150,
      easing: 'easeInOutQuad',
    })
  }
})

watch([isOpen, side], ([newValue, newSide]) => {
  if (mobileMenuRef.value) {
    anime({
      targets: mobileMenuRef.value,
      translateX: newValue
        ? '0%'
        : newSide === 'left'
          ? '-100%'
          : '100%',
      duration: 150,
      easing: 'easeInOutQuad',
    })
  }
})
</script>

<style scoped lang="scss">
.mobile-navigation {
  @apply sticky top-0 w-full h-full z-50;
}

.menu-toggle {
  @apply btn btn-square bg-transparent outline-none ring-0 border-none shadow-none fixed top-4 right-4;
}

.mobile-menu {
  @apply fixed top-0 w-64 h-full z-50 overflow-auto vertical-scrollbar bg-base-100 ring-1 ring-base-300 shadow-lg transform transition-transform duration-300 ease-in-out;

  &.menu-left {
    left: 0;
    right: auto;
  }
  &.menu-right {
    right: 0;
    left: auto;
  }

  &.animation-push {
    @apply translate-x-0;
  }

  &.animation-overlay {
    @apply translate-x-0;
  }

  &.animation-reveal {
    @apply translate-x-0;
  }

  &.orientation-horizontal {
    @apply w-full h-auto top-auto bottom-0 left-0;
  }
}

.menu-items {
  @apply p-4 space-y-2;
}

.overlay {
  @apply fixed inset-0 bg-black bg-opacity-50;
}

.is-open {
  .mobile-menu {
    @apply translate-x-0;
  }
}

.vertical-scrollbar::-webkit-scrollbar-thumb {
  @apply bg-primary/50;
}

.vertical-scrollbar::-webkit-scrollbar-thumb:hover {
  @apply bg-primary/80;
}

.vertical-scrollbar::-webkit-scrollbar-track {
  --tw-bg-opacity: 1;
  @apply bg-base-100;
}

</style>
