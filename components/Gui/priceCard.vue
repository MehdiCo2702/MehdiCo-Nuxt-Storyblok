<!-- filepath: /d:/WebDev/Fadel Khadija E-Commerce/MehdiCo Nuxt Storyblok/components/Gui/priceCard.vue -->
<template>
  <div class="w-full max-w-xs sm:max-w-sm lg:max-w-md h-fit p-4 sm:p-6 bg-base-100 rounded-lg shadow-lg relative" :class="plan.featured ? 'ring-2 ring-info' : 'ring-1 ring-base-300'">
    <!-- if featured then show a badge at the top of the card center of the card -->
    <div v-if="plan.featured" class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-info text-white px-2 py-1 rounded-full">
      <span class="text-xs font-semibold">Empfohlen</span>
    </div>
    
    <div class="flex justify-center items-center mb-4">
      <h3 class="text-lg sm:text-xl lg:text-2xl font-bold">{{ plan.name }}</h3>
    </div>
    <div class="flex justify-center items-baseline my-4 sm:my-6 lg:my-8">
      <span class="text-3xl sm:text-4xl lg:text-5xl font-extrabold">{{ plan.price }}</span>
    </div>
    <ul class="mb-4 sm:mb-6 lg:mb-8 space-y-2 sm:space-y-4 text-left">
      <li v-for="(feature, index) in plan.features" :key="index" class="flex items-center gap-2">
        <Icon name="mdi:check" color="green" size="1.4rem" />
        <span class="text-sm sm:text-base lg:text-lg font-normal leading-tight">{{ feature }}</span>
      </li>
    </ul>
    <NuxtLink
      v-if="plan.action[0].action === 'intern'"
      :to="plan.action[0].link.cached_url"
      class="btn btn-block text-sm sm:text-base lg:text-lg font-semibold"
      :class="plan.featured ? 'btn-info' : 'btn-primary'"
    >
      {{ plan.action[0].title }}
    </NuxtLink>
    <a
      v-else-if="plan.action[0].action === 'extern'"
      :href="plan.action[0].link.url"
      target="_blank"
      rel="noopener noreferrer"
      class="btn btn-block text-sm sm:text-base lg:text-lg font-semibold"
      :class="plan.featured ? 'btn-info' : 'btn-primary'"
    >
      {{ plan.action[0].title }}
    </a>
    <NuxtLink
      v-else-if="plan.action[0].action === 'customLink'"
      :to="plan.action[0].link.url"
      class="btn btn-block text-sm sm:text-base lg:text-lg font-semibold"
      :class="plan.featured ? 'btn-info' : 'btn-primary'"
    >
      {{ plan.action[0].title }}
    </NuxtLink>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  plan: {
    name: string
    price: string
    features: string[]
    featured: boolean,
    action: [
      {
        title: string
        action: string
        link: {
          cached_url: string
          url: string
        }
      }
    ]
  }
}>()
</script>

<style scoped>
/* Add any additional styles if needed */
</style>