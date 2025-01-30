<!-- components/Site/fetchingData.vue -->
<template>
  <div v-if="isFetching"
    class="fixed inset-0 flex flex-col items-center justify-center bg-base-100 text-base-content z-[100] p-4">
    <!-- Loading state -->
    <div class="text-center text-white w-full" v-auto-animate>
      <div v-if="!fetchComplete" class="flex flex-col items-center gap-6 w-full h-28">
        <Icon name="svg-spinners:blocks-scale" class="w-12 h-12 text-warning transition-all duration-300 ease-in-out" />
        <p class="badge badge-soft badge-xl text-warning transition-all duration-300 ease-in-out">
          Daten werden abgerufen, bitte warten.
        </p>
      </div>
      <!-- Success / Error states -->
      <div v-else-if="fetchComplete" :class="[
        'flex flex-col items-center gap-6 w-full',
        props.errorMessage != '' ? 'h-fit' : 'h-28'
        ]" v-auto-animate>

        <Icon name="line-md:circle-filled-to-confirm-circle-filled-transition" v-if="props.showSuccess"
          class="w-12 h-12 text-success transition-all duration-300 ease-in-out" />
        <p class="badge badge-soft badge-xl text-success transition-all duration-300 ease-in-out" v-if="props.showSuccess">
          Update fertig! Seite wird neu geladen.
        </p>

        <Icon name="line-md:close-circle-filled" v-if="props.showError && !props.showSuccess"
          class="w-12 h-12 text-error transition-all duration-300 ease-in-out" />
        <p class="badge badge-soft badge-xl text-error transition-all duration-300 ease-in-out" v-if="props.showError && !props.showSuccess">
          Fehler beim Abrufen der Daten.
        </p>
        <div class="text-start text-wrap font-mono mockup-code max-w-lg max-h-96 overflow-y-auto" v-if="props.showError && props.errorMessage != '' && !props.showSuccess">
          <p class="p-8 break-words">
            {{ props.errorMessage ? props.errorMessage : 'Keine Fehlermeldung vorhanden.' }}
          </p>
        </div>

      </div>

      <button :class="[
        'transition-opacity duration-500 ease-out',
        { 'opacity-100' : fetchComplete && (props.showSuccess || props.showError) },
        { 'opacity-0' : !fetchComplete }
      ]" @click="refreshPage" :disabled="!fetchComplete">
        <div :class="['btn btn-primary', !fetchComplete ? 'cursor-default' : '']">
          Refresh Page
        </div>
      </button>



    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  isFetching: {
    type: Boolean,
    required: true
  },
  fetchComplete: {
    type: Boolean,
    required: true
  },
  showSuccess: {
    type: Boolean,
    default: false
  },
  showError: {
    type: Boolean,
    default: false
  },
  errorMessage: {
    type: String,
    default: ''
  }
})

const refreshPage = () => {
  window.location.reload()
}
</script>

<style scoped></style>