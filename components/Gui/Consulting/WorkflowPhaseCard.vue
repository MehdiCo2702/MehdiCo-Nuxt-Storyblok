<!-- components/Gui/Consulting/WorkflowPhaseCard.vue -->
<template>
  <div class="relative min-w-full">
    <div class="absolute top-0 left-0 -ml-4 mt-2 hidden md:block">
      <span
        class="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white text-xl font-bold">{{ phaseNum }}</span>
    </div>
    <div
      class="w-full max-w-xs sm:max-w-sm lg:max-w-md h-full md:pl-8 p-6 bg-base-100 ring-1 ring-base-300 shadow-lg rounded-lg">
      <div class="md:hidden mb-4 flex items-center">
        <span
          class="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-lg font-bold mr-2">{{ phaseNum }}</span>
        <h3 class="text-lg font-bold">{{ phaseTitle }}</h3>
      </div>
      <h3 class="text-lg font-bold">{{ phaseTitle }}</h3>
      <ul class="mt-4 flex flex-col gap-4 flex-grow flex-1">
        <GuiConsultingPhaseStepItem
        v-for="(step, index) in phaseSteps"
        :key="index"
        :stepIcon="step.stepIcon"
        :stepName="step.stepName"
        :stepDescription="step.stepDescription"
      />
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { PhaseStep } from '~/types/consultingTypes';

defineProps<{
  phaseNum: number;
  phaseTitle: string;
  phaseSteps: PhaseStep[];
}>();


</script>

<style></style>