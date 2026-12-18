<template>
  <div v-editable="blok">

    <GuiQuickService v-if="quickServices.length > 0" :quickServices="quickServices" />

    <section class="h-full">
      <!-- Cover Image -->
      <section class="relative min-h-[60vh] bg-gray-900">
        <div class="absolute inset-0">
          <img v-if="hero" loading="eager" fetchpriority="high" :src="hero" :srcset="heroSet" sizes="100vw" :alt="blok?.hero_image.alt || blok?.hero_title"
            class="object-cover w-full h-full opacity-40" />
        </div>

        <!-- Content -->
        <div class="relative max-w-7xl mx-auto py-8 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h1 class="text-[30px] md:text-[40px] leading-tight font-extrabold tracking-tight text-white break-words">
            {{ blok?.hero_title }}
          </h1>
          <p class="mt-3 max-w-3xl text-base sm:text-xl text-white">
            {{ blok?.hero_subtitle }}
          </p>
          <NuxtLink to="/#contact" class="btn btn-primary mt-4 min-h-[44px]" @click="setContactService()">
            Angebot anfragen
          </NuxtLink>
        </div>
      </section>
      <nav aria-label="Direkter Kontakt" class="grid grid-cols-2 gap-2 p-3 md:hidden">
        <a class="btn btn-primary" href="tel:+491726678684">Anrufen</a>
        <a class="btn btn-outline" :href="whatsappInquiry">WhatsApp</a>
      </nav>

      <!-- Nav Arrows -->
      <!-- <div>
        <div class="absolute inset-y-0 left-0 flex items-center">
          <NuxtLink to="/service/kuechenmontage"
            class="bg-black bg-opacity-30 hover:bg-opacity-50 text-white p-4 rounded-r-lg transition-all group">

            <Icon name="mdi:chevron-left" class="w-6 h-6 text-white" />
            <div
              class="absolute left-16 bg-black bg-opacity-75 text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Previous: [Service Name]
            </div>
          </NuxtLink>
        </div>

        <div class="absolute inset-y-0 right-0 flex items-center">
          <NuxtLink to="/service/kuechenmontage"
            class="bg-black bg-opacity-30 hover:bg-opacity-50 text-white p-4 rounded-l-lg transition-all group">

            <Icon name="mdi:chevron-right" class="w-6 h-6 text-white" />
            <div
              class="absolute right-16 bg-black bg-opacity-75 text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Next: [Service Name]
            </div>
          </NuxtLink>
        </div>
      </div> -->

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <!-- Service Overview -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div
            class="service-copy lg:col-span-2 bg-base-100 ring-1 ring-base-300 shadow-xl z-10 rounded-lg p-6 relative ms-auto w-full">
            <!-- <span
              class="icon-[tabler--quote] text-base-300/80 absolute -bottom-1 end-6 size-16 rotate-0 rtl:rotate-180"></span>
            <span
              class="icon-[tabler--quote] text-base-300/80 absolute -top-1 start-6 size-16 rotate-180 rtl:rotate-0"></span> -->
            <div class="relative z-[1] prose text-[16px] md:text-[17px] max-w-none text-pretty">
              <GuiRichTextRenderer :text="serviceBeschreibung" />
            </div>
          </div>

          <!-- Booking Card -->
          <div class="lg:col-span-1">
            <div class="bg-base-100 ring-1 ring-base-300 shadow-xl rounded-lg p-6 relative">
              <h2 class="text-xl font-medium text-center">{{ blok?.card_title }}</h2>
              <div class="mt-4">
                <div v-if="blok.service_cost || blok.cost_type" class="flex items-baseline justify-between">
                  <span class="text-2xl font-semibold">€{{ blok?.service_cost }}</span>
                  <span class="text-md text-gray-500">{{ blok?.cost_type }}</span>
                </div>

                <div v-if="blok.action?.[0]?.link" class="mt-6" v-on:click="setContactService()">
                  <NuxtLink v-if="localHref(blok.action[0].link.url) === '/#contact'" to="/#contact"
                    class="btn btn-block text-sm sm:text-base lg:text-lg font-semibold"
                    :class="blok.featured ? 'btn-info' : 'btn-primary'">
                    {{ blok.action[0].title }}
                  </NuxtLink>
                  <NuxtLink v-else-if="blok.action[0].action === 'intern'" :to="blok.action[0].link.cached_url"
                    class="btn btn-block text-sm sm:text-base lg:text-lg font-semibold"
                    :class="blok.featured ? 'btn-info' : 'btn-primary'">
                    {{ blok.action[0].title }}
                  </NuxtLink>
                  <a v-else-if="blok.action[0].action === 'extern'" :href="blok.action[0].link.url" target="_blank"
                    rel="noopener noreferrer" class="btn btn-block text-sm sm:text-base lg:text-lg font-semibold"
                    :class="blok.featured ? 'btn-info' : 'btn-primary'">
                    {{ blok.action[0].title }}
                  </a>
                  <NuxtLink v-else-if="blok.action[0].action === 'customLink'" :to="blok.action[0].link.url"
                    class="btn btn-block text-sm sm:text-base lg:text-lg font-semibold"
                    :class="blok.featured ? 'btn-info' : 'btn-primary'">
                    {{ blok.action[0].title }}
                  </NuxtLink>
                </div>
              </div>

              <!-- Features List -->
              <div v-if="serviceGuarantee" class="mt-6 border-t border-base-content/50 pt-6">
                <GuiRichTextRenderer :text="serviceGuarantee" />
              </div>
            </div>
          </div>
        </div>

        <!-- Reviews Section -->
        <div class="mt-16">
          <h2 class="text-2xl font-bold mb-8">Kundenrezensionen</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <GuiUserRatings v-for="review in blok.reviews" :key="review._uid" :review="review" />
            <div v-if="(blok.reviews || []).length < 3"
              class="bg-base-100 ring-1 ring-base-300 shadow-xl rounded-lg p-6 flex flex-col gap-4 items-center justify-center">
              <p class="text-base-content/90">Schicke uns deine Rezension!</p>
              <a href="https://search.google.com/local/writereview?placeid=ChIJZbK7A_pTqEcR_Wr60f5Gaas" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Jetzt bewerten</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Image Gallery -->
      <div v-if="images.length" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 class="text-2xl font-bold mb-8">Galerie</h2>
        <GuiImgGallery :images="images" :options="{
          autoplay: true,
          interval: 5000,
          transition: 'slide'
        }" />
      </div>

    </section>

  </div>
</template>

<script setup>
function localHref(url) {
  return (url || '#').replace(/^https:\/\/(?:www\.)?mehdi-co\.com\/(?!\/)/i, '/');
}

const props = defineProps({
  blok: {
    type: Object,
    required: true
  }
});

const quickServices = ref((props.blok?.Service ?? []).map(service => ({
  _uid: service._uid,
  Service_Icon: service.Service_Icon,
  Service_Name: service.Service_Name,
  Service_Price: service.Service_Price,
  Service_Billing_Method: service.Service_Billing_Method,
  Service_Link: service.service_link
})));

const whatsappInquiry = computed(() => {
  const topic = String(props.blok?.hero_title || 'Handwerksarbeiten').trim()
  const fields = /entrümpel|wohnungsauflösung/i.test(topic)
    ? ['Räume und Gegenstände', 'Etage und Aufzug']
    : /renovierung|sanierung|innenausbau/i.test(topic)
      ? ['Fläche in m²', 'Gewünschte Arbeiten']
      : ['Was soll gemacht werden?', 'Umfang oder Maße']
  const message = ['Hallo MehdiCo, ich hätte gerne ein Angebot.', 'Leistung: ' + topic,
    'Ort oder PLZ: ', ...fields.map(field => field.endsWith('?') ? field : field + ': '), 'Wunschtermin: '].join('\n')
  return 'https://wa.me/491726678684?text=' + encodeURIComponent(message)
})

function renderServiceText(doc) {
  return (renderRichText(doc) || '').replace(/href="https:\/\/(?:www\.)?mehdi-co\.com\/(?!\/)/gi, 'href="/')
    .replaceAll('href="https://wa.me/491726678684"', () => 'href="' + whatsappInquiry.value + '"');
}

const serviceBeschreibung = computed(() => {
  const doc = props.blok?.description;
  if (!Array.isArray(doc?.content)) return renderServiceText(doc);
  const levels = doc.content.filter(node => node.type === 'heading').map(node => Number(node.attrs?.level) || 2);
  if (!levels.length) return renderServiceText(doc);
  const base = Math.min(...levels);
  let previous = 1;
  const content = doc.content.map(node => {
    if (node.type !== 'heading') return node;
    const relative = 2 + (Number(node.attrs?.level) || 2) - base;
    previous = Math.min(6, previous + 1, relative);
    return { ...node, attrs: { ...node.attrs, level: previous } };
  });
  return renderServiceText({ ...doc, content });
});
const serviceGuarantee = computed(() => renderRichText(props.blok?.service_guarantee));

const images = computed(() => (props.blok?.Images ?? []).filter(image => image?.filename).map((image, index) => ({
  id: image.id,
  src: image.filename,
  alt: image.alt || `${props.blok?.hero_title || 'MehdiCo'} – Bild ${index + 1}`,
  thumbnail: image.filename
})));

const contactStore = useContactFormStore();

const route = useRoute();
const { id: service } = route.params;

// Function to capitalize the first letter of a string
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}

const hero = computed(() => props.blok?.hero_image?.filename)
const heroSet = computed(() => {
  const url = hero.value
  const match = url?.match(/^https:\/\/a\.storyblok\.com\/f\/\d+\/(\d+)x\d+\/[^/?]+\/[^/?]+\.(?:jpe?g|png|webp)$/i)
  if (!match) return undefined
  const max = Math.min(Number(match[1]), 1920)
  if (!max) return undefined
  return [...[480, 768, 1024, 1440].filter(w => w < max), max]
    .map(w => url + '/m/' + w + 'x0/filters:format(webp):quality(80) ' + w + 'w')
    .join(', ')
})

function setContactService() {
  const capitalizedService = props.blok?.hero_title || capitalizeFirstLetter(String(service || '').replaceAll('-', ' '));
  contactStore.updateService(capitalizedService);
}

</script>

<style>
html[data-theme="corporate"] .service-copy .prose a:not(.btn) {
  color: #174e94;
  text-decoration: underline;
  text-underline-offset: 0.18em;
}
</style>
