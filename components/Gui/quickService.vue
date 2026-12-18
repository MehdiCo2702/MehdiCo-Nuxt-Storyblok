<template>
  <div :class="[ 
    'fixed top-1/2 -translate-y-1/2 z-30',
    $viewport.isLessThan('tablet') && !isQuickAccessOpen ? '-right-6' : 'right-0',
    !isQuickAccessOpen ? 'pointer-events-none' : 'pointer-events-auto' // Hinzugefügt
  ]">
    <div
      class="bg-base-100 ring-1 ring-base-300 shadow-xl rounded-l-lg overflow-hidden transform transition-transform duration-300"
      :class="[isQuickAccessOpen ? 'translate-x-0' : 'translate-x-[calc(100%-3rem)]']">
      <button 
        :aria-expanded="isQuickAccessOpen" aria-label="Schnellzugriff" @click="isQuickAccessOpen = !isQuickAccessOpen"
        class="absolute z-50 left-0 top-1/2 -translate-y-1/2 bg-base-100/75 h-full w-7 rounded-l-lg items-center flex"
        :class="{ 'pointer-events-auto': true, 'pointer-events-none': !isQuickAccessOpen }"
      >
        <Icon name="mdi:chevron-right" size="2rem" class="transform transition-transform duration-300 z-50"
          :class="{ 'rotate-180': !isQuickAccessOpen }" />
      </button>

      <div class="w-64 max-h-[70vh] overflow-y-auto p-4 ml-4">
        <p class="text-lg font-semibold mb-4">Schnellzugriff</p>
        <div class="space-y-2">
          <NuxtLink v-for="service in quickServices" :key="service._uid || service.Service_Name" :to="service.Service_Link"
            class="btn btn-text btn-block rounded-lg btn-lg h-24 flex items-center justify-between">
            <div class="flex items-center">
              <Icon :name="service.Service_Icon" size="2rem" class="w-8 h-8 text-info" />
              <div class="ml-3">
                <p class="font-medium">
                  {{ service.Service_Name }}
                </p>
                <p class="text-sm text-base-content/60">{{ service.Service_Price }} {{ service.Service_Billing_Method }}</p>
              </div>
            </div>
          </NuxtLink>
          <NuxtLink
            to="/#services"
            class="btn btn-primary btn-block"
          >
            Alle Leistungen
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>

const { $viewport } = useNuxtApp()

const props = defineProps({ quickServices: { type: Array, default: () => [] } })

const isQuickAccessOpen = ref(false);
</script>

<style>

</style>