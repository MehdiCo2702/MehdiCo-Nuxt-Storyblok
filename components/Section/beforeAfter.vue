<template>
  <section id="vorhernachher" class="py-16 bg-base-100">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-8">{{ blok.title }}</h2>
      <div class="w-full h-full px-8 py-6 gap-6 flex flex-wrap justify-center items-center">

        <div v-for="item in props.blok.bilder"
          class="px-8 py-6 gap-6 flex flex-1 flex-wrap justify-center items-center">
          <GuiImgCompare class="rounded-lg" :key="item._uid" :before="item.vorher.filename"
            :beforeName="item.vorher.name" :after="item.nachher.filename" :afterName="item.nachher.name" />

          <div class="w-full h-fit flex gap-1 flex-col flex-1 flex-shrink flex-wrap items-start justify-start">
            <h2 class="text-xl font-bold text-start">{{ item.job_name }}</h2>
            <p class="text-start text-base-content/80">{{ item.was_wurde_neu_gemacht }}</p>
          </div>
        </div>



      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>

const props = defineProps<{
  blok: any;
}>()

</script>

<style scoped>
/* Add any additional styles here */
</style>