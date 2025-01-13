<template>
  <div :class="[
    'bg-base-100 ring-1 ring-base-300 shadow-lg w-full h-fit rounded-lg p-6 my-12 flex flex-1 flex-shrink flex-col gap-4',
    ]">

    <h2 class="text-2xl font-bold">Unsere Preisgarantie</h2>

    <div :class="[
      'flex flex-1 flex-wrap gap-8 justify-start',
      $viewport.isLessThan('tablet') ? 'flex-col' : 'flex-row'
      ]">

      <!-- Guarantee item 1 -->
      <div v-for="item in guaranteeItems" :key="item.title" class="flex flex-1 gap-4 justify-start">
        <Icon :name="item.icon" size="2rem" class="text-info" />
        <span class="flex flex-col gap-1">
          <h3 class="text-lg font-bold">{{ item.title }}</h3>
          <p class="text-sm">{{ item.description }}</p>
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