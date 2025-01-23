<template>
  <div class="relative w-full min-h-screen">
    <NuxtLoadingIndicator />
    <div>
      <slot />
      <GuiFab />
      <GuiScrollToTop />
    </div>
  </div>
</template>

<script setup>
</script>