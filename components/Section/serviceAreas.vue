<template>
  <section id="servicearea" class="py-16 bg-base-100">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-16">{{ props.blok.title }}</h2>
      <div class="grid lg:grid-cols-2 gap-12">


        <div id="serviceInfoCard" v-for="card in blok.card" :key="card._uid">
          <div class="bg-base-100 ring-1 ring-base-300 shadow-lg p-6 rounded-lg">
            <h3 class="text-xl font-bold mb-4">{{ card.title }}</h3>
            <p class="text-secondary-600 mb-4">
              {{ card.beschreibung }}
            </p>
            <ul class="space-y-3">
              <li class="flex items-center gap-2" v-for="punkt in card.punkte">
                <Icon name="mdi:check" class="w-5 h-5 text-primary-600" />
                <span>{{ punkt.text }}</span>
              </li>
            </ul>
          </div>
        </div>

        <GuiLeafletMap class="" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  blok: any
}>()
</script>

<style></style>