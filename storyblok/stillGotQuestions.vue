<!-- filepath: /d:/WebDev/Fadel Khadija E-Commerce/MehdiCo Nuxt Storyblok/storyblok/stillGotQuestions.vue -->
<template>
  <section class="bg-base-100 py-12 px-4 sm:px-6 lg:px-8 text-center">
    <div v-editable="blok" class="max-w-3xl mx-auto">
      <h2 class="text-3xl sm:text-4xl font-bold text-base-content mb-8">
        {{ blok.title[0].text }}
      </h2>
      <div v-for="(action, index) in blok.action" :key="index">
        <NuxtLink
          v-if="action.action === 'intern'"
          :to="action.link.cached_url"
          class="btn btn-wide btn-primary btn-lg mb-4"
        >
          {{ action.title }}
        </NuxtLink>
        <a
          v-else-if="action.action === 'extern'"
          :href="action.link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-wide btn-primary btn-lg mb-4"
        >
          {{ action.title }}
        </a>
        <NuxtLink
          v-else-if="action.action === 'customLink'"
          :to="action.link.url"
          class="btn btn-wide btn-primary btn-lg mb-4"
        >
          {{ action.title }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ blok: any }>();
</script>