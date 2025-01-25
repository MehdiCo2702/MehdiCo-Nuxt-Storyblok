<template>
  <div v-if="showOverlay" class="fixed inset-0 flex flex-col items-center justify-center bg-base-100 text-base-content z-[100] p-4">
    <Icon icon="mdi:construction" class="text-6xl mb-4" />
    <h1 class="text-3xl font-bold mb-4">Website Under Construction</h1>
    <p class="mb-8">We are still working on it! Please come back soon.</p>
    <button @click="hideOverlay" class="btn btn-primary flex items-center">
      <Icon icon="mdi:arrow-right" class="mr-2" />
      Visit Website Anyways
    </button>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{ showOverlay: boolean }>();
const emit = defineEmits(['update:showOverlay']);

function hideOverlay() {
  // Emit an event to notify the parent component to hide the overlay
  emit('update:showOverlay', false);
}
</script>