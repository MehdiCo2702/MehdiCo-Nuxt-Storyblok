<template>
  <section id="prices" data-section class="bg-base-100">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-center mb-8 sm:mb-12 md:mb-16">
        <div class="w-1/4 h-0.5 bg-base-300"></div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 mx-6">{{ pricesProp.title }}</h2>
        <div class="w-1/4 h-0.5 bg-base-300"></div>
      </div>
      
      <GuiPriceGuarantee />

      <div class="w-full h-full p-6 gap-8 flex flex-wrap justify-center items-center">
        <GuiPriceCard v-for="card in pricesProp.priceCards" :key="card.plan_Name" :plan="{
          name: card.plan_Name,
          price: card.plane_Price,
          features: card.plan_Features.map(feature => feature.text),
          featured: card.plan_Featured,
          action: card.action
        }" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">

// Define the interface for the prices section
interface PriceCard {
  plan_Name: string
  plane_Price: string
  plan_Featured: boolean
  plan_Features: { text: string }[]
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

interface PriceSection {
  title: string
  subtitle: string
  priceCards: PriceCard[]
}

// Define props
const props = defineProps<{
  pricesProp: PriceSection
}>()

// Assign prop to local prices object
const prices = props.pricesProp
</script>