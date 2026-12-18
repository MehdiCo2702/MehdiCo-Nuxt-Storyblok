<template>
  <div class="bg-base-100 ring-1 ring-base-300 shadow-xl rounded-lg p-6">
    <div class="flex items-center mb-4">
      <div class="flex text-yellow-400">
        <Icon
          v-for="star in Math.floor(review.rating)"
          :key="star"
          name="mdi:star"
          class="w-5 h-5"
        />
        <Icon
          v-if="review.rating % 1 !== 0"
          name="mdi:star-half-full"
          class="w-5 h-5"
        />
      </div>
      <span class="ml-2 text-sm text-base-content/80">({{ review.rating }})</span>
    </div>
    <p class="mb-4 text-base-content/90">
      {{ review.customer_quote }}
    </p>
    <div class="flex items-center">
      <div v-if="review.customer_image?.filename" class="h-10 w-10 rounded-full">
        <NuxtImg loading="lazy" width="40" height="40" :src="review.customer_image.filename" :alt="review.customer_image.alt" class="h-10 w-10 rounded-full object-cover" />
      </div>
      <div class="ml-3">
        <p class="text-sm font-medium">{{ review.customer_name }}</p>
        <p class="text-sm text-base-content/80">{{ new Date(review.review_date).toLocaleDateString() }}</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  review: {
    type: Object,
    required: true
  }
});
</script>

<style scoped>
/* Add any specific styles if needed */
</style>