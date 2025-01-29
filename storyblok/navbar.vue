<template>
  <!-- <div class="sticky top-0 z-50">
    <SiteNavBar :navigationItems="props.blok?.nav_items" />
  </div> -->
  <div class="sticky top-0 z-50">
    <SiteNavBar2 :navigationItems="props.blok?.nav_items" />
  </div>
</template>

<script setup>
const props = defineProps({
  blok: { type: Object }
})
</script>

<style scoped>
/* Add any additional styles here */
</style>