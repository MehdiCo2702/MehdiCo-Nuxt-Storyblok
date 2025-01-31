<template>
  <section id="servicearea" data-section class="pb-8 sm:pb-12 md:pb-16 bg-base-100">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
      <div class="flex items-center justify-center mb-8 sm:mb-12 md:mb-16">
        <div class="w-1/4 h-0.5 bg-base-300"></div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 mx-6">{{ props.blok.title }}</h2>
        <div class="w-1/4 h-0.5 bg-base-300"></div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
        <div id="serviceInfoCard" v-for="card in blok.card" :key="card._uid" class="bg-base-100 ring-1 ring-base-300 shadow-lg p-4 sm:p-6 rounded-lg">
          <h3 class="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-4">{{ card.title }}</h3>
          <p class="text-sm sm:text-base md:text-lg text-secondary-600 mb-2 sm:mb-4">
            {{ card.beschreibung }}
          </p>
          <ul class="space-y-2 sm:space-y-3">
            <li class="flex items-center gap-2" v-for="punkt in card.punkte" :key="punkt.text">
              <Icon name="mdi:check" class="w-4 h-4 sm:w-5 sm:h-5 text-primary-600" />
              <span class="text-sm sm:text-base md:text-lg">{{ punkt.text }}</span>
            </li>
          </ul>
        </div>
        <!-- <GuiLeafletMap /> -->
         <GuiMapBox />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  blok: any
}>()
</script>

<style></style>