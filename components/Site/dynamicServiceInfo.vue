<template>
  <div>

    <!-- Quick Access Sidebar -->
    <div class="fixed right-0 top-1/2 -translate-y-1/2 z-30">
      <div
        class="bg-base-100 ring-1 ring-base-300 shadow-xl rounded-l-lg overflow-hidden transform transition-transform duration-300"
        :class="[isQuickAccessOpen ? 'translate-x-0' : 'translate-x-[calc(100%-3rem)]']">
        <button @click="isQuickAccessOpen = !isQuickAccessOpen"
          class="absolute z-50 left-0 top-1/2 -translate-y-1/2 bg-base-100/75 h-full w-7 rounded-l-lg items-center flex">

          <Icon name="mdi:chevron-right" size="2rem" class="transform transition-transform duration-300 z-50"
            :class="{ 'rotate-180': !isQuickAccessOpen }" />
        </button>

        <div class="w-64 max-h-[70vh] overflow-y-auto p-4 ml-4">
          <h3 class="text-lg font-semibold mb-4">Quick Access</h3>
          <div class="space-y-2">
            <NuxtLink v-for="service in services" :key="service.id" to="#"
              class="btn btn-text btn-block rounded-lg btn-lg h-24 flex items-center justify-between">
              <div class="flex items-center">
                <img :src="service.image" :alt="service.title" class="w-12 h-12 rounded-md object-cover" />
                <div class="ml-3">
                  <p class="font-medium">
                    {{ service.title }}
                  </p>
                  <p class="text-sm text-base-content/60">€{{ service.price }}/hr</p>
                </div>
              </div>
            </NuxtLink>
            <button
              class="btn btn-primary btn-block">
              View All Services
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Hero Section -->
    <section class="relative h-[60vh] bg-gray-900">
      <!-- Cover Image -->
      <div class="absolute inset-0">
        <img src="https://picsum.photos/1920/1080" alt="Placeholder" class="object-cover w-full h-full opacity-40" />
      </div>

      <!-- Content -->
      <div class="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
        <h1 class="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Montage
        </h1>
        <p class="mt-6 max-w-3xl text-xl text-primary-content/80">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua.
        </p>
      </div>

      <!-- Nav Arrows -->
      <div class="absolute inset-y-0 left-0 flex items-center">
        <NuxtLink to="/service/kuechenmontage"
          class="bg-black bg-opacity-30 hover:bg-opacity-50 text-white p-4 rounded-r-lg transition-all group">

          <Icon name="mdi:chevron-left" class="w-6 h-6 text-white" />
          <div
            class="absolute left-16 bg-black bg-opacity-75 text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Previous: [Service Name]
          </div>
        </NuxtLink>
      </div>

      <div class="absolute inset-y-0 right-0 flex items-center">
        <NuxtLink to="/service/kuechenmontage"
          class="bg-black bg-opacity-30 hover:bg-opacity-50 text-white p-4 rounded-l-lg transition-all group">

          <Icon name="mdi:chevron-right" class="w-6 h-6 text-white" />
          <div
            class="absolute right-16 bg-black bg-opacity-75 text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Next: [Service Name]
          </div>
        </NuxtLink>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <!-- Service Overview -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <blockquote class="lg:col-span-2 bg-base-100 ring-1 ring-base-300 shadow-xl z-10 rounded-lg p-6 relative ms-auto">
            <span class="icon-[tabler--quote] text-base-300/80 absolute -bottom-1 end-6 size-16 rotate-0 rtl:rotate-180"></span>
            <span class="icon-[tabler--quote] text-base-300/80 absolute -top-1 start-6 size-16 rotate-180 rtl:rotate-0"></span>
            <div class="relative z-[1] prose prose-lg max-w-none text-pretty">
              <h2 class="text-2xl font-bold">About This Service</h2>
              <p class="mt-4 text-lg">
                Our [Service Name] service is designed to meet the highest standards.
                We use eco-friendly products and advanced techniques to ensure your space not only looks clean
                but is genuinely healthy.
              </p>

              <h3 class="mt-8 text-xl font-bold">
                What's Included
              </h3>
              <ul class="mt-4 list-disc list-inside text-lg">
                <li>Deep cleaning of all rooms</li>
                <li>Window and glass cleaning</li>
                <li>Floor cleaning and sanitization</li>
                <li>Bathroom and kitchen deep cleaning</li>
                <li>Dust removal from all surfaces</li>
              </ul>
            </div>
          </blockquote>

          <!-- Booking Card -->
          <div class="lg:col-span-1">
            <div class="bg-base-100 ring-1 ring-base-300 shadow-xl rounded-lg p-6 relative">
              <h3 class="text-lg font-medium">Book This Service</h3>
              <div class="mt-4">
                <div class="flex items-baseline justify-between">
                  <span class="text-2xl font-semibold">€120</span>
                  <span class="text-md text-gray-500">per hour</span>
                </div>

                <div class="mt-6">
                  <button
                    class="btn btn-block btn-primary">
                    Book Now
                  </button>
                </div>
              </div>

              <!-- Features List -->
              <div class="mt-6 border-t border-base-content/50 pt-6">
                <h4 class="text-sm font-medium">Service Features</h4>
                <ul class="mt-4 space-y-3">
                  <li class="flex items-start">
                    <Icon name="mdi:check" class="w-5 h-5 text-success flex-shrink-0" />
                    <span class="ml-3 text-sm ">Professional equipment</span>
                  </li>
                  <li class="flex items-start">
                    <Icon name="mdi:check" class="w-5 h-5 text-success flex-shrink-0" />
                    <span class="ml-3 text-sm ">Eco-friendly products</span>
                  </li>
                  <li class="flex items-start">
                    <Icon name="mdi:check" class="w-5 h-5 text-success flex-shrink-0" />
                    <span class="ml-3 text-sm ">Trained professionals</span>
                  </li>
                  <li class="flex items-start">
                    <Icon name="mdi:check" class="w-5 h-5 text-success flex-shrink-0" />
                    <span class="ml-3 text-sm ">100% satisfaction guarantee</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Reviews Section -->
        <div class="mt-16">
          <h2 class="text-2xl font-bold mb-8">Customer Reviews</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="i in 3" :key="i" class="bg-base-100 ring-1 ring-base-300 shadow-xl rounded-lg p-6">
              <div class="flex items-center mb-4">
                <div class="flex text-yellow-400">
                  <!-- <StarIcon v-for="star in 5" :key="star" class="h-5 w-5" /> -->
                  <Icon name="mdi:star" v-for="star in 5" :key="star" class="w-5 h-5" />
                </div>
              </div>
              <p class="mb-4 text-base-content/90">
                "Excellent service! The team was professional, thorough, and left our space spotless.
                Highly recommended!"
              </p>
              <div class="flex items-center">
                <div class="h-10 w-10 rounded-full">
                  <img src="https://picsum.photos/40" alt="User" class="h-10 w-10 rounded-full object-cover" />
                </div>
                <div class="ml-3">
                  <p class="text-sm font-medium">Jane Smith</p>
                  <p class="text-sm text-base-content/80">2 weeks ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- thumbs gallery -->
          
      <GuiThumbsGalleryVertical />
        

    </section>

  </div>
</template>

<script setup>
const isQuickAccessOpen = ref(false);

import { useThemeStore } from '~/stores/theme'
const theme = useThemeStore()

const services = [
  {
    id: 1,
    title: "Professional Cleaning",
    image: "https://picsum.photos/1920/1080",
    price: 50,
    description: "Expert cleaning solutions tailored to your needs."
  },
  {
    id: 2,
    title: "Deep Cleaning",
    image: "https://picsum.photos/1920/1080",
    price: 75,
    description: "Thorough deep cleaning for a spotless environment."
  },
  {
    id: 3,
    title: "Office Cleaning",
    image: "https://picsum.photos/1920/1080",
    price: 60,
    description: "Professional cleaning services for office spaces."
  }
];
</script>