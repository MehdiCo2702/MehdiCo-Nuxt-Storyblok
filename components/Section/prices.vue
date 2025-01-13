<template>
  <section id="prices" class="py-16 bg-base-100">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-4">{{ pricesProp.title }}</h2>
      
      <GuiPriceGuarantee />

      <div class="w-full h-full p-6 gap-8 flex flex-wrap justify-center items-center">
        <GuiPriceCard v-for="card in pricesProp.priceCards" :key="card.plan_Name" :plan="{
          name: card.plan_Name,
          price: card.plane_Price,
          features: card.plan_Features.map(feature => feature.text),
          featured: card.plan_Featured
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