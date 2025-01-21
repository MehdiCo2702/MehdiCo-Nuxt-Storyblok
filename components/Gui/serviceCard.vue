<template>
  <div
    class="bg-base-100 ring-1 ring-base-300 shadow-lg 
           p-4 sm:p-6 
           w-full max-w-xs sm:max-w-sm lg:max-w-md
           h-auto min-h-[16rem] sm:min-h-[18rem] lg:min-h-[20rem]
           rounded-lg hover:shadow-xl transition-shadow duration-300 
           hover:ring-2 hover:ring-info ring-opacity-50">
    <div class="flex items-center justify-center 
                h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 
                mb-3 sm:mb-4 text-info">
      <Icon 
        :name="service.icon_name" 
        class="w-8 h-8 sm:w-10 sm:h-10 lg:w-14 lg:h-14"
      />
    </div>
    <h3 class="text-lg sm:text-xl lg:text-2xl font-semibold mb-2">{{ service.title }}</h3>
    <p class="text-sm sm:text-base lg:text-lg text-base-content/80">{{ service.description }}</p>
  </div>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'

interface Service {
  icon_name: string
  title: string
  description: string
}

defineProps({
  service: {
    type: Object as PropType<Service>,
    required: true
  }
})
</script>

<style></style>