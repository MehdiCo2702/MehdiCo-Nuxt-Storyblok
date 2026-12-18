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
                :to="getLinkTo(item)"
                class="nav-link relative text-base-content/80 hover:text-primary transition-all duration-300"
              >
                {{ item.name }}
                <span class="nav-line"></span>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Footer Rechts -->
        <div class="w-full md:w-1/3 mb-6">
          <h3 class="text-lg font-semibold mb-4">{{ props.blok.footer_rechts[0].title }}</h3>

          <p v-for="item in props.blok.footer_rechts[0].text" :key="item._uid" class="flex items-center mt-2">
            <Icon :name="item.icon_name" size="1.4rem" class="mr-2" />
            <a v-if="contactHref(item.text)" :href="contactHref(item.text)" class="hover:underline">{{ item.text }}</a>
            <span v-else>{{ item.text }}</span>
          </p>

        </div>

      </div>

      <hr class="my-6 border-secondary" />

      <div class="flex flex-wrap justify-between items-center">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <p>&copy; {{ new Date().getFullYear() }} {{ props.blok.copy_right_text }}</p>
          <!-- Legal links stay in code so they are on every page regardless of Storyblok content -->
          <NuxtLink v-for="legal in legalLinks" :key="legal.to" :to="legal.to" class="link link-hover text-base-content/80 hover:text-primary">
            {{ legal.label }}
          </NuxtLink>
          <button type="button" class="link link-hover text-base-content/80 hover:text-primary" @click="openConsentSettings">
            Cookie-Einstellungen
          </button>
        </div>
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
const theme = useThemeStore()
const { openSettings: openConsentSettings } = useConsent()

const legalLinks = [
  { to: '/impressum', label: 'Impressum' },
  { to: '/datenschutz', label: 'Datenschutz' },
  { to: '/agb', label: 'AGB' },
]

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

const getLinkTo = (item: NavigationItem) => {
  if (item.type === 'section') {
    return { path: '/', hash: `#${item.link}` }
  }

  return `/${item.link}`
}

const handleLogoClick = () => {
  if (route.path === '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    router.push('/')
  }
}

function contactHref(value: string) {
  const text = String(value || '').trim()
  if (/^[^\s@?&]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(text)) return 'mailto:' + text
  if (/^(?:\+49|0)[0-9 ()/-]+$/.test(text)) {
    const number = text.replace('(0)', '').replace(/[^+0-9]/g, '')
    if (number.length >= 8) return 'tel:' + number
  }
  return undefined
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