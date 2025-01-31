<template>
  <div class="aspect-[4/3] w-[85%] place-self-center z-10">
    <section class="relative h-full w-full rounded-xl overflow-hidden ring-1 ring-base-300 shadow-lg" data-mapbox>
      <figure class="h-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1244936.0975601!2d11.696962536040338!3d52.45168519074228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a84fede87c369b%3A0x8122269c3452df8c!2sBrandenburg!5e0!3m2!1sen!2sde!4v1738318670300!5m2!1sen!2sde"
          loading="lazy"
          frameborder="0"
          referrerpolicy="no-referrer-when-downgrade"
          :class="[
            'w-full h-full border-none grayscale',
            theme.isDark ? 'invert' : ''
          ]"></iframe>
      </figure>
    </section>
  </div>
</template>

<script lang="ts" setup>

const theme = useThemeStore();
// theme.isDark returns a true or false statement

</script>

<style scoped lang="scss">
.place-name {
  background-color: red;
}
</style>