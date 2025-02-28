<!-- components/Gui/Consulting/PhaseStepItem.vue -->
<template>
  <li class="flex items-start mb-4">
    <div class="mr-4 min-w-8 flex justify-center">
      <Icon :name="stepIcon" class="text-xl text-base-content" />
    </div>
    <div>
      <h4 class="font-medium text-base mb-1">{{ stepName }}</h4>
      <p v-if="stepDescription" class="text-base-content/70 text-sm">{{ stepDescription }}</p>
    </div>
  </li>
</template>

<script setup lang="ts">
defineProps<{
  stepIcon: string;
  stepName: string;
  stepDescription?: string;
}>();
</script>