<template>
  <div v-editable="blok">
    <StoryblokComponent v-if="navbarBlok" :blok="navbarBlok" />
    <StoryblokComponent v-for="item in blok.body" :key="item._uid" :blok="item" />
    <StoryblokComponent v-if="footerBlok" :blok="footerBlok" />
  </div>
</template>

<script setup>
const props = defineProps({ blok: Object })

// Navbar and footer are maintained once, on the Home story. A page's own navBar/footer fields
// are only used if Home has none, so editors don't have to update every page.
const home = await useHomeChrome()
const navbarBlok = computed(() => home.navbarBlok.value ?? props.blok?.navBar?.[0])
const footerBlok = computed(() => home.footerBlok.value ?? props.blok?.footer?.[0])
</script>
