<template>
  <div v-editable="blok">
    <!-- <SectionConsulting v-if="blok.component === 'consulting'" :consultingProp="blok" /> -->
    <SectionConsulting v-if="blok.component === 'consulting'" :title="processedData.title"
      :workflowPhases="processedData.workflowPhases" :Button="processedData.Button" />
  </div>
</template>

<script setup lang="ts">
import { processConsultingData } from '~/utils/processConsultingData';
import type { ConsultingProps } from '~/types/consultingTypes'
const props = defineProps<{ blok: any }>()

const processedData: ConsultingProps = processConsultingData(props.blok);
</script>