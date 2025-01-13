<template>
  <div
    class="bg-base-100 ring-1 ring-base-300 shadow-lg p-6 w-[28rem] h-64 rounded-lg hover:shadow-xl transition-shadow duration-300 hover:ring-2 hover:ring-info ring-opacity-50">
    <div class="flex items-center justify-center h-16 w-16 mb-4 text-info">
      <Icon :name="service.icon_name" size="3.5rem" />
    </div>
    <h3 class="text-xl font-semibold mb-2">{{ service.title }}</h3>
    <p>{{ service.description }}</p>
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