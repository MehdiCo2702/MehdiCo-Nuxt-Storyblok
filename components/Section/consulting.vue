<!-- components/Section/consulting.vue -->
<template>
  <section id="consulting" data-section class="bg-base-100">
    <div class="container mx-auto px-4">

      <div class="flex items-center justify-center mb-8 sm:mb-12 md:mb-16">
        <div class="w-1/4 h-0.5 bg-base-300"></div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 mx-6">{{ title }}</h2>
        <div class="w-1/4 h-0.5 bg-base-300"></div>
      </div>

      <GuiPriceGuarantee />

      <div class="w-full flex flex-col gap-8 items-center">

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-4 justify-self-center">
          <GuiConsultingWorkflowPhaseCard
            v-for="phase in workflowPhases"
            :key="phase.phaseNum"
            :phaseNum="phase.phaseNum"
            :phaseTitle="phase.phaseTitle"
            :phaseSteps="phase.phaseSteps"
          />
        </div>

        <div class="flex justify-center">
          <NuxtLink :to="Button.link.url" v-on:click="contactStore.updateService('Beratung')" class="btn btn-lg btn-primary flex flex-col w-fit">
            <!-- <Icon name="mdi:email" class="mr-2" /> -->
            <p>{{ Button.title }}</p>
          </NuxtLink>
        </div>
        
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import type { ConsultingProps } from '~/types/consultingTypes';

const contactStore = useContactFormStore();

const props = defineProps<ConsultingProps>();
</script>