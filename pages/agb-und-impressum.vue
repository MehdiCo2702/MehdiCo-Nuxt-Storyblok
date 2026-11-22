<template>
  <div v-if="story">
    <!-- Navbar -->
    <div v-if="navbarBlok">
      <StoryblokComponent :blok="navbarBlok" />
    </div>
    <div>
      <!-- Main Content -->
      <section class="px-6 py-3">
        <div class="bg-base-100 ring-1 ring-base-300 shadow 
           p-4 sm:p-6 w-full h-auto rounded-lg hover:shadow-lg
           transition-shadow duration-300 hover:ring-2
           hover:ring-info ring-opacity-50">
          <StoryblokComponent :blok="agbBlok" />
        </div>
      </section>
      <section class="px-6 py-3">
        <div class="bg-base-100 ring-1 ring-base-300 shadow 
           p-4 sm:p-6 w-full h-auto rounded-lg hover:shadow-lg
           transition-shadow duration-300 hover:ring-2
           hover:ring-info ring-opacity-50">
          <StoryblokComponent :blok="impressumBlok" />
        </div>
      </section>
    </div>
    <!-- Footer -->
    <div v-if="footerBlok" class="mt-12">
      <StoryblokComponent :blok="footerBlok" />
    </div>
  </div>
  <div v-else>
    <SiteErrorPage />
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const version: 'published' | 'draft' | undefined = config.public.storyBlokVersion as 'published' | 'draft' | undefined;
const story = await useAsyncStoryblok('agb-und-impressum', { version: version });

if (!story.value) {
  throw createError({ statusCode: 404, statusMessage: 'Seite nicht gefunden', fatal: true })
}

const navbarBlok = story?.value.content?.navBar?.[0];
const agbBlok = story?.value.content?.body?.find((blok: any) => blok.component === 'agb');
const impressumBlok = story?.value.content?.body?.find((blok: any) => blok.component === 'impressum');
const footerBlok = story?.value.content?.footer?.[0];

useStoryblokSeo(story.value)
</script>

<style scoped>
.text-primary {
  color: #3fd0ff;
}

.bg-primary {
  background-color: #3fd0ff;
}

.text-secondary {
  color: #b3b3ff;
}
</style>