<template>
  <div class="min-h-screen bg-base-100 flex items-center justify-center px-4">
    <div class="max-w-lg w-full text-center">
      <!-- Animated 404 Number -->
      <div class="relative">
        <h1 class="text-9xl font-bold text-gray-200 animate-pulse">404</h1>
        <div class="flex items-center justify-center">
          <div class="space-y-2">
            <div class="h-2 w-56 bg-gray-200 rounded-full animate-pulse"></div>
            <div class="h-2 w-40 bg-gray-200 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      <!-- Error Message -->
      <h2 class="mt-8 text-3xl font-semibold">Page Not Found</h2>
      <p class="mt-4">
        Sorry, we couldn't find the page you're looking for. Perhaps you've mistyped the URL or the page has been moved.
      </p>

      <!-- add a self scrollable div that contains the actual error message. make it collapsable so that it does not show unless the user clicks on show error details -->
      <div v-if="props.error">
        <div class="mt-8">
          <button class="btn btn-lg btn-primary" @click="handleShowErrorDetails">
            <span v-if="showErrorDetails">Hide Error Details</span>
            <span v-else>Show Error Details</span>
          </button>
        </div>

        <div v-if="showErrorDetails" class="mt-8 p-4 bg-base-200 rounded-lg text-left">
          <pre>{{ props.error }}</pre>
        </div>
      </div>

      <!-- Navigation Options -->
      <div class="mt-12 space-y-4">
        <button @click="handleReturn" class="btn btn-lg btn-soft">
          <Icon name="mdi:arrow-back" size="1.4rem" />
          <span>Go Back</span>
        </button>

        <div class="mt-4">
          <NuxtLink to="/"
            class="text-warning hover:text-warning/80 font-medium inline-flex items-center transition-colors duration-200 gap-2">
            <Icon name="mdi:home" size="1.4rem" />
            <span>Return Home</span>
          </NuxtLink>
        </div>
      </div>

      <!-- Decorative Elements -->
      <div class="mt-16 flex justify-center space-x-4">
        <div class="w-3 h-3 bg-indigo-400 rounded-full animate-bounce"></div>
        <div class="w-3 h-3 bg-indigo-500 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
        <div class="w-3 h-3 bg-indigo-600 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const router = useRouter()

const props = defineProps<{
  error?: any
}>()

const handleReturn = () => {
  router.go(-1)
}

const showErrorDetails = ref(false)

const handleShowErrorDetails = () => {
  showErrorDetails.value = !showErrorDetails.value
}
</script>