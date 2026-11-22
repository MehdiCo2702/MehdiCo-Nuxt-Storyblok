<template>
  <div class="aspect-[4/3] w-[85%] place-self-center z-10">
    <section class="relative h-full w-full rounded-xl overflow-hidden ring-1 ring-base-300 shadow-lg" data-mapbox>
      <!-- DSGVO: the Google Maps embed only loads after consent ("Alle akzeptieren") or an explicit click -->
      <figure v-if="showMap" class="h-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1244936.0975601!2d11.696962536040338!3d52.45168519074228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a84fede87c369b%3A0x8122269c3452df8c!2sBrandenburg!5e0!3m2!1sen!2sde!4v1738318670300!5m2!1sen!2sde"
          title="Karte unseres Servicegebiets Berlin und Brandenburg"
          loading="lazy"
          frameborder="0"
          referrerpolicy="no-referrer-when-downgrade"
          :class="[
            'w-full h-full border-none grayscale',
            theme.isDark ? 'invert' : ''
          ]"></iframe>
      </figure>

      <div v-else class="h-full flex flex-col items-center justify-center gap-3 p-4 sm:p-6 text-center bg-base-200">
        <span class="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </span>
        <p class="font-semibold">Servicegebiet: Berlin &amp; Brandenburg</p>
        <p class="text-sm text-base-content/80 max-w-sm">
          Die Karte wird von Google Maps bereitgestellt. Beim Laden werden Daten wie Ihre IP-Adresse an Google übertragen.
        </p>
        <button type="button" class="btn btn-primary btn-sm" @click="loadOnce = true">
          Karte laden
        </button>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>

const theme = useThemeStore();
// theme.isDark returns a true or false statement

const { allAccepted } = useConsent();
// Visitors who chose "Nur notwendige" (or haven't decided yet) can still load the map for this page view
const loadOnce = ref(false);
const showMap = computed(() => allAccepted.value || loadOnce.value);

</script>

<style scoped lang="scss">
.place-name {
  background-color: red;
}
</style>
