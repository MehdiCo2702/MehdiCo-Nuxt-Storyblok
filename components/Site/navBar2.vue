<template>
  <nav class="sticky top-0 w-full z-50 transition-all duration-300 bg-base-100/90 caret-transparent"
    :class="{ 'shadow-lg shadow-base-shadow/20 rounded-b-box': scrolled }">
    <div class="w-full mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center gap-2 justify-between h-20">
        <!-- Brand Logo -->
        <a href="#" @click.prevent="handleLogoClick">
          <SiteBrandLogo />
        </a>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center justify-between w-full space-x-8">
          <div class="flex items-center">

            <div class="flex items-center justify-between w-full space-x-8">
              <div v-for="page in combinedStories" :key="page.slug">
                <NuxtLink v-if="!page.nested" :to="page.path" :class=" [
                  `nav-link relative py-2 font-medium 
                  text-base-content hover:text-primary 
                  transition-all duration-300`,
                  { 'text-primary nav-link-active': isActivePage(page.slug) }
                ]">
                  {{ page.slug === 'faq' ? 'FAQ' : page.name }}
                  <span class="nav-line"></span>
                </NuxtLink>
                <GuiDropDownNav v-else :title="page.name"
                  :items="page.stories?.map(story => ({ slug: story.slug, label: story.name })) || []" />
              </div>

            </div>

          </div>
          <SiteThemeSwitch v-if="$viewport.isGreaterOrEquals('tablet') && navItems.length <= 0" />
        </div>

        <!-- Mobile menu -->
        <div class="md:hidden flex items-center space-x-4" @click="toggleMenu">
          <Menu as="div" class="relative inline-block text-left">
            <MenuButton
              class="inline-flex items-center justify-center p-2 rounded-lg text-base-content hover:bg-base-200 focus:outline-none focus:ring-2 focus:ring-primary/50">
              <span class="sr-only">Open menu</span>
              <Icon name="mdi:hamburger-menu" class="h-6 w-6" aria-hidden="true" />
            </MenuButton>

            <!-- <transition enter-active-class="transition duration-100 ease-out"
              enter-from-class="transform scale-95 opacity-0" enter-to-class="transform scale-100 opacity-100"
              leave-active-class="transition duration-75 ease-in" leave-from-class="transform scale-100 opacity-100"
              leave-to-class="transform scale-95 opacity-0">
              <MenuItems
                class="absolute right-0 mt-2 w-56 origin-top-right rounded-lg bg-base-100 shadow-lg ring-1 ring-base-content/5 focus:outline-none">
                <div class="px-1 py-1">
                  <MenuItem v-for="item in navigationItems" :key="item.name" v-slot="{ active }">
                  <component :is="item.type === 'section' ? 'a' : 'NuxtLink'"
                    :href="item.type === 'section' ? '#' + item.link : null"
                    :to="item.type === 'page' ? '/' + item.link : null" :class="[
                      `group flex w-full items-center rounded-md px-2 py-2 text-sm nav-link relative font-medium 
                      text-base-content hover:text-primary transition-all duration-300`,
                      { 'text-primary nav-link-active': isActiveLink(item) }
                    ]">
                    {{ item.name }}
                    <span class="nav-line-mobile"></span>
                  </component>
                  </MenuItem>
                </div>
              </MenuItems>
            </transition> -->
          </Menu>
        </div>

        <!-- <GuiMobileNavigation class="md:hidden" :navMenuItems="storiesStore.combinedStories" /> -->
        
      </div>
    </div>
    <div class="flex w-full justify-between px-4 sm:px-6 lg:px-8 items-center pb-2" v-if="$viewport.isGreaterOrEquals('tablet') && navItems.length > 0">
      <div class="hidden md:flex items-center justify-between w-full space-x-8">
        <div class="flex items-center">
          <template v-for="item in navItems" :key="item.name">
            <NuxtLink
              :to="getLinkTo(item)"
              :class="[
                `nav-link relative py-2 font-medium 
                  text-base-content hover:text-primary 
                  transition-all duration-300 px-3`,
                // { 'text-lg px-3': $viewport.isGreaterOrEquals('desktop') },
                // { 'px-2': $viewport.isLessOrEquals('tablet') }
                { 'text-primary nav-link-active': isActiveLink(item) }
              ]">
              {{ item.name }}
              <span class="nav-line"></span>
            </NuxtLink>
          </template>
        </div>
      </div>
      <!-- is equals tablet -->
      <!-- <SiteThemeSwitch v-if="$viewport.match('tablet')" /> -->
       <SiteThemeSwitch />
    </div>
  </nav>
</template>

<script lang="ts" setup>
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'
import { capitalize } from 'vue'
import type { Story } from '~/stores/stories'

// types for the navigationItems array:
interface NavigationItem {
  name: string
  link: string
  type: string
}

const props = defineProps({
  navigationItems: Array<NavigationItem>,
})

const router = useRouter()
const route = useRoute()
const $viewport = useViewport()
const storiesStore = useStoriesStore()
const navStories = ref<Story[]>()
const navigationStore = useNavigationMenuStore()

const toggleMenu = () => {
  navigationStore.toggleMenu()
}

const scrolled = ref(false)
const navItems = ref<NavigationItem[]>([]);
// const nestedStories = ref<Record<string, Story[]>>({})
// const normalStories = ref<Story[]>([])
const combinedStories = ref<Story[]>([])
const currentSection = ref<string | null>(null)

// crete an intersection observer for sections
const observerOptions = {
  root: null,
  rootMargin: '-20% 0px -90% 0px', // Adjust these values to change when sections are considered "active"
  threshold: 0
}

const updateHash = (sectionId: string | null) => {
  if (sectionId && sectionId !== currentSection.value) {
    currentSection.value = sectionId
    // Preserve existing state when updating URL hash
    history.replaceState({ ...history.state }, '', sectionId ? `#${sectionId}` : ' ')
  }
}

const createSectionObserver = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id
        updateHash(sectionId)
      }
    })
  }, observerOptions)

  // Observe all sections
  const sections = document.querySelectorAll('[data-section]')
  sections.forEach(section => observer.observe(section))

  return observer
}

if (props.navigationItems) {
  navItems.value = props.navigationItems.map((item) => ({
    name: item.name,
    link: item.link,
    type: item.type,
  }))
}

const handleLogoClick = () => {
  if (route.path === '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    router.push({ path: '/' })
  }

  // Remove any hash in the route
  if (window.location.hash) {
    history.replaceState(null, '', ' ')
  }
}

const handleScroll = () => {
  scrolled.value = window.scrollY > 20
}

const isActivePage = (slug: string): boolean => {
  const page = combinedStories.value.find(page => page.slug === slug);
  return page?.path ? route.path === page.path : false;
}

const isActiveLink = (item: NavigationItem): boolean => {
  if (item.type === 'page') {
    return route.path === '/' + item.link;
  } else if (item.type === 'section') {
    return currentSection.value === item.link;
  }
  return false;
}

const getLinkTo = (item: NavigationItem) => {
  if (item.type === 'section') {
    return { path: '/', hash: `#${item.link}` }
  }

  return `/${item.link}`
}

// Smooth scroll to section when clicking nav links
const handleSectionClick = (event: Event, link: string) => {
  if (event.target instanceof HTMLAnchorElement && link) {
    event.preventDefault()
    const section = document.getElementById(link)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
      updateHash(link)
    } else {
      console.warn(`Couldn't find element using selector "#${link}"`)
    }
  }
}

let sectionObserver: IntersectionObserver | null = null

function handleSectionObserving() {
  // Initialize section observer
  sectionObserver = createSectionObserver()

  // Add click handlers for section links
  const sectionLinks = document.querySelectorAll('a[href^="#"]')
  sectionLinks.forEach(link => {
    link.addEventListener('click', (e) =>
      handleSectionClick(e, link.getAttribute('href')?.slice(1) || '')
    )
  })
}

function processStories() {
  navStories.value = computed(() => storiesStore.getStories).value

  // Process the stories to create navigation menu items
  if (navStories.value.length > 0) {
    const processedStories = navStories.value.map((story) => ({
      name: story.name,
      slug: story.slug,
      path: story.path,
      tag_list: story.tag_list || [],
      nested: story.tag_list?.length > 0,
    }));
    

    /**
     * ! USING BETTER COMMENTS VS-CODE EXTENSION
     * ? Creates a nested menu structure based on tags from a list of stories.
     *
     * * This function processes an array of stories and organizes them into a nested
     * * menu where each tag serves as a key, and the associated value is an array of
     * * stories that contain that tag. Each story now includes a 'name' property.
     *
     * ? @param {Story[]} processedStories - The array of stories to process. Each story has { name, slug, path, tag_list, nested }.
     * ? @returns {Record<string, Story[]>} - An object where each key is a capitalized tag and the value is an array of stories associated with that tag.
     *
     * * Example:
     *
     * const processedStories = [
     *   { name: 'Story 1', slug: 'story-1', path: '/story-1', tag_list: ['technology', 'vue'], nested: false },
     *   { name: 'Story 2', slug: 'story-2', path: '/story-2', tag_list: ['technology', 'react'], nested: false },
     *   { name: 'Story 3', slug: 'story-3', path: '/story-3', tag_list: ['design'], nested: false },
     * ];
     *
     * const nestedMenu = processedStories.reduce((acc: Record<string, Story[]>, story: Story) => {
     *   story.tag_list.forEach((tag) => {
     *     const capitalizedTag = capitalize(tag);
     *     if (!acc[capitalizedTag]) {
     *       acc[capitalizedTag] = [];
     *     }
     *     acc[capitalizedTag].push(story);
     *   });
     *   return acc;
     * }, {});
     *
     * * Result:
     * {
     *   Technology: [
     *     { name: 'Story 1', slug: 'story-1', path: '/story-1', tag_list: ['technology', 'vue'], nested: false },
     *     { name: 'Story 2', slug: 'story-2', path: '/story-2', tag_list: ['technology', 'react'], nested: false },
     *   ],
     *   Vue: [
     *     { name: 'Story 1', slug: 'story-1', path: '/story-1', tag_list: ['technology', 'vue'], nested: false },
     *   ],
     *   React: [
     *     { name: 'Story 2', slug: 'story-2', path: '/story-2', tag_list: ['technology', 'react'], nested: false },
     *   ],
     *   Design: [
     *     { name: 'Story 3', slug: 'story-3', path: '/story-3', tag_list: ['design'], nested: false },
     *   ],
     * }
     */
    const nestedMenu = processedStories.reduce((acc: Record<string, Story[]>, story: Story) => {
      story.tag_list.forEach((tag) => {
        const capitalizedTag = capitalize(tag);
        if (!acc[capitalizedTag]) {
          acc[capitalizedTag] = [];
        }
        acc[capitalizedTag].push(story);
      });
      return acc;
    }, {});

    // Function to separate normal pages from nested menu
    const normalPages = processedStories.filter((story) => !story.tag_list?.includes('services')).map((story) => ({
      name: story.name,
      slug: story.slug,
      path: story.slug.toLowerCase() === 'home' ? '/' : `/${story.slug}`,
      tag_list: story.tag_list,
      nested: false
    }));

    // Combine normal pages and nested menu
    const combinedPages = [
      ...normalPages,
      {
        name: 'Services',
        slug: 'services',
        tag_list: ['services'],
        nested: true,
        stories: nestedMenu['Services'] || []
      }
    ];

    // Sort combined pages to ensure Home is first, Services nested button is second, FAQ is uppercase, and others follow
    combinedPages.sort((a, b) => {
      if (a.slug.toLowerCase() === 'home') return -1;
      if (b.slug.toLowerCase() === 'home') return 1;
      if (a.slug.toLowerCase() === 'services') return -1;
      if (b.slug.toLowerCase() === 'services') return 1;
      if (a.slug.toLowerCase() === 'faq') return -1;
      if (b.slug.toLowerCase() === 'faq') return 1;
      return 0;
    });

    // Set the combined pages
    combinedStories.value = combinedPages;
    storiesStore.combinedStories = combinedPages;
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll);

  handleSectionObserving();
  processStories();
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)

  // Cleanup section observer
  if (sectionObserver) {
    sectionObserver.disconnect()
  }

  // Remove click handlers
  const sectionLinks = document.querySelectorAll('a[href^="#"]')
  sectionLinks.forEach(link => {
    link.removeEventListener('click', (e) =>
      handleSectionClick(e, link.getAttribute('href')?.slice(1) || '')
    )
  })

  // remove route hash
  if (window.location.hash) {
    history.replaceState(null, '', ' ')
    currentSection.value = null
  }
})

// Watch route changes to reset section tracking
watch(route, () => {
  currentSection.value = null
  if (window.location.hash) {
    const sectionId = window.location.hash.slice(1)
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
      updateHash(sectionId)
    } else {
      console.warn(`Couldn't find element using selector "#${sectionId}"`)
    }
  }
})

// watch for changes to storiesStore stories state and call the processStories function
watch(() => storiesStore.getStories, () => {
  processStories();
})

</script>

<style lang="scss">
.nav-link {
  display: inline-block;
  transform: translateY(0);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-2px);

    .nav-line {
      transform: scaleX(1);
      opacity: 1;
    }

    .nav-line-mobile {
      transform: scaleX(1);
      opacity: 1;
    }
  }
}

.nav-line {
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: var(--color-primary);
  transform: scaleX(0);
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: center;
}

.nav-line-mobile {
  position: absolute;
  bottom: -2px;
  left: 2.5%;
  width: 50%;
  height: 2px;
  background-color: var(--color-primary);
  transform: scaleX(0);
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: center;
}

.nav-link-active {

  .nav-line,
  .nav-line-mobile {
    transform: scaleX(1);
    opacity: 1;
  }
}
</style>