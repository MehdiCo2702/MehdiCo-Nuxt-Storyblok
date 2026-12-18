<template>
  <section id="landing" data-section v-editable="blok" class="relative w-full min-h-[80vh]">
    <!-- Background Image -->
    <div 
      class="absolute inset-0 z-0 bg-cover bg-center"
      :style="{
        backgroundImage: `url(${blok.background_image?.filename})`,
        filter: 'brightness(0.4)'
      }"
    />
    
    <!-- Content -->
    <div class="relative z-[5]">
      <div class="container mx-auto py-32 sm:py-48 lg:py-56">
        <div class="text-center max-w-3xl mx-auto">
          <h1 class="text-[30px] md:text-[40px] leading-tight font-bold tracking-tight text-white">
            {{ blok.headline }}
          </h1>
          <p class="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl leading-7 sm:leading-8 text-primary-content px-2 sm:px-6 lg:px-0" style="text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);">
            {{ blok.description }}
          </p>
          <div class="mt-6 sm:mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-x-6">
            <!-- Primary Button -->
            <a
              as="a"
              :href="localHref(blok.primary_button_link?.url)"
              class="btn btn-info btn-wide btn-lg"
            >
              <Icon name="ph:phone" size="2rem"/>
              {{ blok.primary_button_text }}
            </a>

            <!-- Secondary Button -->
            <a
              as="a"
              :href="localHref(blok.secondary_button_link?.url)"
              class="btn btn-success btn-wide btn-lg"
            >
              <Icon name="mdi:whatsapp" size="2rem"/>
              {{ blok.secondary_button_text }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
function localHref(url) {
  return (url || '#').replace(/^https:\/\/(?:www\.)?mehdi-co\.com\/(?!\/)/i, '/');
}


defineProps({ blok: Object })
</script>

<style>
</style>