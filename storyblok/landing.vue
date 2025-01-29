<template>
  <section id="landing" data-section v-editable="blok" class="relative w-full min-h-[80vh]">
    <!-- Background Image -->
    <div 
      class="absolute inset-0 z-0 bg-cover bg-center"
      :style="{
        backgroundImage: `url(${blok.background_image?.filename})`,
        filter: 'brightness(0.7)'
      }"
    />
    
    <!-- Content -->
    <div class="relative z-[5]">
      <div class="container mx-auto py-32 sm:py-48 lg:py-56">
        <div class="text-center max-w-3xl mx-auto">
          <h1 class="text-4xl font-bold tracking-tight text-white sm:text-6xl animate-fade-in">
            {{ blok.headline }}
          </h1>
          <p class="mt-6 text-lg leading-8 text-gray-200">
            {{ blok.description }}
          </p>
          <div class="mt-6 sm:mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-x-6">
            <!-- Primary Button -->
            <a
              as="a"
              :href="blok.primary_button_link?.url || '#'"
              class="btn btn-info btn-wide btn-lg"
            >
              <Icon name="ph:phone" size="2rem"/>
              {{ blok.primary_button_text }}
            </a>

            <!-- Secondary Button -->
            <a
              as="a"
              :href="blok.secondary_button_link?.url || '#'"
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
defineProps({ blok: Object })
</script>

<style>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.6s ease-out;
}
</style>