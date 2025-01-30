<!-- filepath: /d:/WebDev/Fadel Khadija E-Commerce/MehdiCo Nuxt Storyblok/components/Gui/categoryDropdown.vue -->
<template>
  <div class="relative">
    <button
      @click="toggleDropdown"
      class="btn btn-block btn-text justify-between"
    >
      {{ props.title }}
      <svg
        class="w-4 h-4 ml-2"
        :class="{ 'transform rotate-180': isOpen }"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </button>
    <ul
      ref="dropdownRef"
      :id="`dropdown-${props.title}`"
      class="w-full rounded-md overflow-hidden pl-2"
      style="display: none; height: 0;"
    >
      <li v-for="item in props.items" :key="item.slug">
        <NuxtLink
          :to="item.to || '/' + item.slug"
          @click="props.closeMenu"
          class="btn btn-block btn-text justify-normal h-full"
        >
          {{ item.label || capitalize(item.slug) }}
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import anime from 'animejs'
import { capitalize } from 'vue'

interface DropdownItem {
  slug: string
  to?: string
  label?: string
}

interface Props {
  title: string
  items: DropdownItem[]
  closeMenu?: () => void
}

const props = defineProps<Props>()
const isOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

function toggleDropdown() {
  isOpen.value = !isOpen.value
}

watch(isOpen, (newVal) => {
  if (!dropdownRef.value) return

  if (newVal) {
    // Reveal the element before measuring its scrollHeight
    dropdownRef.value.style.display = 'block'
    const targetHeight = dropdownRef.value.scrollHeight

    // Set initial height to 0 for animation
    dropdownRef.value.style.height = '0px'

    anime({
      targets: dropdownRef.value,
      height: targetHeight,
      duration: 300,
      easing: 'easeInOutQuad',
      complete: () => {
        // Remove inline height so it can size naturally
        if (dropdownRef.value) {
          dropdownRef.value.style.height = 'auto'
        }
      }
    })
  } else {
    const startHeight = dropdownRef.value.scrollHeight
    dropdownRef.value.style.height = `${startHeight}px`

    anime({
      targets: dropdownRef.value,
      height: 0,
      duration: 300,
      easing: 'easeInOutQuad',
      complete: () => {
        // Hide after animation
        if (dropdownRef.value) {
          dropdownRef.value.style.display = 'none'
        }
      }
    })
  }
})
</script>

<style scoped lang="scss">

</style>