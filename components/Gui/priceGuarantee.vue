<template>
  <div class="bg-base-100 ring-1 ring-base-300 shadow-lg w-full h-fit rounded-lg p-4 sm:p-6 my-8 sm:my-12 flex flex-1 flex-shrink flex-col gap-4">
    <h2 class="text-lg sm:text-xl lg:text-2xl font-bold">Unsere Preisgarantien</h2>
    <div class="flex flex-1 flex-wrap gap-4 sm:gap-6 lg:gap-8 justify-start">
      <!-- Guarantee item 1 -->
      <div v-for="item in guaranteeItems" :key="item.title" class="flex flex-1 gap-2 sm:gap-4 justify-start">
        <Icon :name="item.icon" class="text-info min-w-8 min-h-8 max-w-8 max-h-8" />
        <span class="flex flex-col gap-1">
          <h3 class="text-sm sm:text-base lg:text-lg font-bold">{{ item.title }}</h3>
          <p class="text-xs sm:text-sm lg:text-base">{{ item.description }}</p>
        </span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>

const { $viewport } = useNuxtApp()


const guaranteeItems = [
  {
    icon: 'tabler:shield-check-filled',
    title: 'Festpreisgarantie',
    description: 'Keine versteckten Kosten oder Überraschungen',
  },
  {
    // icon should be a clock
    icon: 'tabler:clock-filled',
    title: 'Pünktlichkeitsgarantie',
    description: 'Wir halten unsere Terminzusagen ein',
  },
  {
    icon: 'mdi:smiley',
    title: 'Zufriedenheitsgarantie',
    description: 'Qualität und Service nach höchsten Standards',
  }
]

</script>

<style></style>