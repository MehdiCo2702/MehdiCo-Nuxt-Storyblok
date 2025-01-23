<template>
  <nav class="sticky top-0 w-full z-50 transition-all duration-300 bg-base-100/90 caret-transparent"
    :class="{ 'shadow-lg shadow-base-shadow/20 rounded-b-box': scrolled }">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Brand Logo -->
        <a href="#" @click.prevent="handleLogoClick">
          <SiteBrandLogo />
        </a>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center justify-between w-full space-x-8">
          <div class="flex items-center">
            <template v-for="item in navItems" :key="item.name">
              <component :is="item.type === 'section' ? 'a' : 'NuxtLink'"
                :href="item.type === 'section' ? '#' + item.link : null"
                :to="item.type === 'page' ? '/' + item.link : null" :class="[
                  `nav-link relative py-2 font-medium 
                  text-base-content hover:text-primary 
                  transition-all duration-300`,
                  { 'text-lg px-3': $viewport.isGreaterOrEquals('desktop') },
                  { 'px-2': $viewport.isLessOrEquals('tablet') }
                ]">
                {{ item.name }}
                <span class="nav-line"></span>
              </component>
            </template>
          </div>
          <!-- <SiteThemeSwitch /> -->
        </div>

        <!-- Mobile menu -->
        <div class="md:hidden flex items-center space-x-4">
          <!-- <SiteThemeSwitch /> -->
          <Menu as="div" class="relative inline-block text-left">
            <MenuButton
              class="inline-flex items-center justify-center p-2 rounded-lg text-base-content hover:bg-base-200 focus:outline-none focus:ring-2 focus:ring-primary/50">
              <span class="sr-only">Open menu</span>
              <Icon name="mdi:hamburger-menu" class="h-6 w-6" aria-hidden="true" />
            </MenuButton>

            <transition enter-active-class="transition duration-100 ease-out"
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
                          text-base-content hover:text-primary 
                          transition-all duration-300`,
                      ]">
                      {{ item.name }}
                      <span class="nav-line-mobile"></span>
                    </component>
                  </MenuItem>
                </div>
              </MenuItems>
            </transition>
          </Menu>
        </div>
      </div>
    </div>
  </nav>
</template>

<script lang="ts" setup>
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'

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

const scrolled = ref(false)
const navItems = ref<NavigationItem[]>([]);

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

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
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
</style>