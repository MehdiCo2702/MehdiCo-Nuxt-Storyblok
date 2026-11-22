<template>
  <SiteLegalPage :navbar-blok="navbarBlok" :footer-blok="footerBlok">
    <SiteDatenschutz />
  </SiteLegalPage>
</template>

<script setup lang="ts">
// The privacy policy text lives in components/Site/datenschutz.vue
const { navbarBlok, footerBlok } = await useHomeChrome()

usePageSeo({
  path: '/datenschutz',
  title: 'Datenschutzerklärung',
  description: 'Datenschutzerklärung von MehdiCo: welche personenbezogenen Daten wir auf mehdi-co.com verarbeiten, zu welchem Zweck und welche Rechte Sie haben.',
})
</script>
