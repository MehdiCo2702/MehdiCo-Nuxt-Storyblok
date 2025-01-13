<template>
  <section id="services" class="py-16 bg-base-100">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-4">{{ blok.Title }}</h2>
      <p class="text-center text-base-content mb-12">{{ blok.subtitle }}</p>
      <div class="w-full h-full px-8 py-6 gap-6 flex flex-wrap justify-center items-center">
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