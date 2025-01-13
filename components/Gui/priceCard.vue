<template>
  <div class="w-[28rem] h-fit p-6 bg-base-100 rounded-lg shadow-lg relative" :class="plan.featured ? 'ring-2 ring-info' : 'ring-1 ring-base-300'">

    <!-- if featured then show a badge at the top of the card center of the card -->
    <div v-if="plan.featured" class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-info text-white px-2 py-1 rounded-full">
      <span class="text-xs font-semibold">Empfohlen</span>
    </div>
    
    <div class="flex justify-center items-center mb-4">
      <h3 class="text-2xl font-bold">{{ plan.name }}</h3>
    </div>
    <div class="flex justify-center items-baseline my-8">
      <span class="text-5xl font-extrabold">{{ plan.price }}</span>
      <!-- <span class="text-gray-500 dark:text-gray-400">/month</span> -->
    </div>
    <ul class="mb-8 space-y-4 text-left">
      <li v-for="(feature, index) in plan.features" :key="index" class="flex items-center gap-2">
        <Icon name="mdi:check" color="green" size="1.4rem" />
        <span class="text-base font-normal leading-tight">{{ feature }}</span>
      </li>
    </ul>
    <button type="button" :class="[
      'btn btn-block text-base font-semibold',
      plan.featured ? 'btn-info' : ' btn-primary'
    ]">
      Angebot anfordern
    </button>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  plan: {
    name: string
    price: string
    features: string[]
    featured: boolean
  }
}>()
</script>

<style>

</style>