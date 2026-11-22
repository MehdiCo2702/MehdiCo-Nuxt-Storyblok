<template>
  <section id="vorhernachher" data-section class="py-8 sm:py-12 md:py-16 bg-base-100">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
      <div class="flex items-center justify-center mb-8 sm:mb-12 md:mb-16">
        <div class="w-1/4 h-0.5 bg-base-300"></div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 mx-6">{{ props.blok.title }}</h2>
        <div class="w-1/4 h-0.5 bg-base-300"></div>
      </div>
      <div class="w-full h-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 gap-4 sm:gap-6 lg:gap-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="item in props.blok.bilder" :key="item._uid" class="px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 flex flex-col items-center">
           <GuiBeforeAfterSlider :beforeImage="item.vorher.filename" :afterImage="item.nachher.filename"
             :beforeAlt="item.vorher.alt || `${item.job_name || 'Projekt'} – vorher`"
             :afterAlt="item.nachher.alt || `${item.job_name || 'Projekt'} – nachher`" />
          <div class="w-full h-fit flex flex-col gap-2 sm:gap-3 lg:gap-4 items-start justify-start">
            <h2 class="text-lg sm:text-xl md:text-2xl font-bold text-start">{{ item.job_name }}</h2>
            <p class="text-sm sm:text-base md:text-lg text-base-content/80">{{ item.was_wurde_neu_gemacht }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
const props = defineProps<{
  blok: any;
}>()
</script>

<style scoped>
/* Add any additional styles here */
</style>