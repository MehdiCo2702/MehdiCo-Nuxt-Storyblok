<template>
  <footer class="text-base-content" :class="[
    theme.isDark ? 'bg-base-200' : 'bg-slate-200',
  ]">
    <div class="container mx-auto py-8 px-4">
      <div class="flex flex-wrap justify-between">

        <!-- Brand Logo and Description -->
        <div class="w-full md:w-1/3 flex px-0 md:px-6 flex-wrap mb-6">
          <NuxtLink to="/" class="flex items-center space-x-2" @click.prevent="handleLogoClick">
            <IconsMehdiCoHeart class="w-8 h-8" />
            <span class="text-xl font-bold">MehdiCo</span>
          </NuxtLink>
          <p class="text-gray-600 text-wrap mt-4 sm:mt-0">
            {{ props.blok.firma_beschreibung }}
          </p>
        </div>

        <!-- Footer Mitte -->
        <div class="w-full md:w-1/3 mb-6">
          <h3 class="text-lg font-semibold mb-4">{{ props.blok.footer_mitte[0].title }}</h3>
          <ul class="space-y-2">
            <li v-for="item in navItems" :key="item.name">
              <NuxtLink
                v-if="item.type === 'page'"
                :to="`/${item.link}`"
                class="nav-link relative text-base-content/80 hover:text-primary transition-all duration-300"
              >
                {{ item.name }}
                <span class="nav-line"></span>
              </NuxtLink>
              <a
                v-else
                :href="`#${item.link}`"
                class="nav-link relative text-base-content/80 hover:text-primary transition-all duration-300"
                @click="(event: Event) => handleClick(event, item)"
              >
                {{ item.name }}
                <span class="nav-line"></span>
              </a>
            </li>
          </ul>
        </div>

        <!-- Footer Rechts -->
        <div class="w-full md:w-1/3 mb-6">
          <h3 class="text-lg font-semibold mb-4">{{ props.blok.footer_rechts[0].title }}</h3>

          <p v-for="item in props.blok.footer_rechts[0].text" :key="item._uid" class="flex items-center mt-2">
            <Icon :name="item.icon_name" size="1.4rem" class="mr-2" />
            {{ item.text }}
          </p>

        </div>

      </div>

      <hr class="my-6 border-secondary" />

      <div class="flex flex-wrap justify-between items-center">
        <p class="text-sm">&copy; {{ new Date().getFullYear() }} {{ props.blok.copy_right_text }}</p>
        <div class="flex space-x-4 mt-4 md:mt-0">

          <NuxtLink v-for="social in props.blok.social_icons" :key="social._uid" :to="social.link || '#'"
            class="hover:text-primary">
            <Icon :name="social.icon_name" size="1.5rem" />
          </NuxtLink>

        </div>
      </div>

    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useThemeStore } from '~/stores/theme'
const theme = useThemeStore()

interface NavigationItem {
  name: string
  link: string
  type: string
}
const props = defineProps<{
  blok: any
}>()

const router = useRouter()
const route = useRoute()

let navigationItems: NavigationItem[] = props.blok.footer_mitte[0].navlink
const navItems = ref<NavigationItem[]>([]);

if (navigationItems) {
  navItems.value = navigationItems.map((item) => ({
    name: item.name,
    link: item.link,
    type: item.type,
  }))
}

const handleClick = (event: Event, item: NavigationItem) => {
  if (item.type === 'section') {
    event.preventDefault() // Prevent default anchor behavior
    const element = document.querySelector(`#${item.link}`)
    if (element) {
      const offset = 30 // Adjust this value to match the navbar height
      const elementPosition = element.getBoundingClientRect().top + window.scrollY
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }
}

const handleLogoClick = () => {
  if (route.path === '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    router.push('/')
  }
}

</script>

<style lang="scss" scoped>
.nav-link {
  display: flex;
  width: fit-content;
  padding-top: 0%;
  transform: translateY(0);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-2px);

    .nav-line {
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
</style>