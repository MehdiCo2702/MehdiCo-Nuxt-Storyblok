<template>
  <section id="services" class="py-8 sm:py-12 md:py-16 bg-base-100">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
      <div class="flex items-center justify-center mb-4 sm:mb-6 md:mb-8">
        <div class="w-1/4 h-0.5 bg-base-300"></div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 mx-6">{{ props.blok.Title }}</h2>
        <div class="w-1/4 h-0.5 bg-base-300"></div>
      </div>
      <p class="text-center text-base-content mb-8 sm:mb-12 md:mb-16">{{ blok.subtitle }}</p>
      
      <div class="w-full h-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 gap-4 sm:gap-6 lg:gap-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
        <NuxtLink
          v-for="service in services"
          :to="`/services/${standardizeTitle(service.title)}`"
          :key="service.title"
        >
          <GuiServiceCard :service="service" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Service {
  icon_name: string
  title: string
  description: string
}

const props = defineProps<{
  blok: any
}>()

const services = ref<Service[]>(props.blok.cards)

function standardizeTitle(title: string): string {
  return title
    .replace(/ü/g, 'ue')
    .replace(/ö/g, 'oe')
    .replace(/ä/g, 'ae')
    .replace(/ß/g, 'ss')
    .toLowerCase()
}
</script>