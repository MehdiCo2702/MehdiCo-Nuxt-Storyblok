<template>
  <div v-editable="blok">

    <GuiQuickService v-if="quickServices.length > 0" :quickServices="quickServices" />

    <section class="h-full">
      <!-- Cover Image -->
      <section class="relative min-h-[280px] md:min-h-[360px] bg-gray-900">
        <div class="absolute inset-0">
          <img v-if="hero" loading="eager" fetchpriority="high" :src="hero" :srcset="heroSet" sizes="100vw" :alt="blok?.hero_image?.alt || blok?.hero_title"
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

      <div v-if="plan" id="projektplan" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <section class="bg-base-100 border border-base-300 rounded-xl p-5 sm:p-7">
          <h2 class="text-xl font-semibold">{{ plan[0] }} – in zwei Schritten zum Angebot</h2>
          <p class="mt-2 text-base">Wählen Sie die Arbeiten aus. Im nächsten Schritt können Sie Ihre Angaben ergänzen und Fotos anhängen.</p>
          <fieldset class="mt-4">
            <legend class="font-medium">1. Was ist geplant?</legend>
            <div class="flex flex-wrap gap-2 mt-2">
              <label v-for="item in plan.slice(1)" :key="item" class="cursor-pointer rounded-lg border px-3 py-2 flex gap-2 items-center min-h-[44px]" :class="works.includes(item) ? 'border-primary bg-primary/10' : 'border-base-300'">
                <input v-model="works" type="checkbox" :value="item" class="checkbox checkbox-sm checkbox-primary">{{ item }}
              </label>
            </div>
          </fieldset>
          <div class="mt-4 grid sm:grid-cols-2 gap-3">
            <label v-if="hasBudget" class="min-w-0">Anlass (optional)
              <select v-model="purpose" class="select select-bordered block w-full mt-1 text-base"><option value="">Bitte wählen</option><option v-for="(_,key) in tips" :key="key">{{ key }}</option></select>
            </label>
            <label v-if="route.params.id !== 'entruempelung-berlin'" class="min-w-0">{{ unitLabel }} in m² (optional)
              <input v-model.number="size" type="number" min="1" max="10000" inputmode="decimal" class="input input-bordered block w-full mt-1 text-base" placeholder="Fläche in m²">
            </label>
          </div>
          <p v-if="purpose" class="mt-3 text-base" aria-live="polite">{{ tips[purpose] }}</p>
          <p v-if="route.params.id === 'entruempelung-berlin'" class="mt-3">Ergänzen Sie im Formular bitte die Etage, den Zugang zum Aufzug und besonders schwere Gegenstände.</p>
          <details v-if="hasBudget" class="mt-4">
            <summary class="cursor-pointer font-medium py-2">Eigenes Renovierungsbudget berechnen</summary>
            <p class="text-sm mb-2">Tragen Sie oben die Fläche ein und hier Ihren eigenen Betrag je Quadratmeter. Das Ergebnis ist Ihr Planungsbudget. Die ausgewählten Arbeiten werden separat angefragt.</p>
            <label>Ihr Budget in €/m²<input v-model.number="rate" class="input input-bordered block w-full max-w-sm mt-1 text-base" type="number" min="0.01" max="100000" step="0.01" inputmode="decimal"></label>
            <output class="block font-semibold mt-2" aria-live="polite">{{ budget ? 'Ihr Gesamtbudget beträgt ' + budget : 'Bitte Fläche und Betrag eingeben.' }}</output>
            <p class="text-sm">Die tatsächlichen Kosten hängen von Zustand, Material und Umfang ab. Sie erhalten einen Preis erst mit dem Angebot.</p>
          </details>
          <NuxtLink to="/#contact" class="btn btn-primary mt-4 h-auto py-3" @click="preparePlan">2. Weiter zum Anfrageformular</NuxtLink>
        </section>
      </div>


      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

        <section v-if="comparison" class="mt-10 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 class="text-xl font-semibold">{{ route.params.id === 'wohnungsrenovierung-berlin' ? 'Holzlamellen am Treppenaufgang' : 'Wasserschaden vor und nach der Instandsetzung' }}</h2>
            <p class="mt-3" v-if="route.params.id === 'wohnungsrenovierung-berlin'">Unter der Dachschräge trennt eine Reihe senkrechter Holzlamellen den Treppenaufgang vom Wohnbereich. Durch die Zwischenräume fällt weiterhin Tageslicht.</p>
            <p class="mt-3">Bewegen Sie den Regler nach rechts, um mehr vom ursprünglichen Zustand zu sehen. Ganz links sehen Sie das fertige Ergebnis.</p>
          </div>
          <figure class="w-full max-w-sm mx-auto">
            <div class="relative overflow-hidden rounded-xl bg-base-200" :style="{ aspectRatio: route.params.id === 'wohnungsrenovierung-berlin' ? '1126/2000' : '3/4' }">
              <img v-for="i in [1,0]" :key="comparison[i][1]" class="absolute inset-0 w-full h-full object-cover" :alt="comparison[i][0]" :src="comparison[i][1] + '/m/720x0/filters:format(webp):quality(80)'" loading="lazy" decoding="async" :style="i === 0 ? { clipPath: 'inset(0 ' + (100-split) + '% 0 0)' } : {}" />
              <div aria-hidden="true" class="absolute top-0 bottom-0 border-l-2 border-white" :style="{left:split+'%'}"></div>
            </div>
            <figcaption class="flex justify-between mt-2 text-sm"><span>Vorher</span><span>Nachher</span></figcaption>
            <input v-model.number="split" type="range" min="0" max="100" aria-label="Anteil des Vorher-Bildes" :aria-valuetext="split + ' Prozent vorher'" class="w-full h-11 cursor-ew-resize" />
          </figure>
        </section>
        <!-- Reviews Section -->
        <div class="mt-16">
          <h2 class="text-2xl font-bold mb-8">Kundenrezensionen</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <GuiUserRatings v-for="review in blok.reviews" :key="review._uid" :review="review" />
            <div v-if="(blok.reviews || []).length < 3"
              class="bg-base-100 ring-1 ring-base-300 shadow-xl rounded-lg p-6 flex flex-col gap-4 items-center justify-center">
              <p class="text-base-content/90">Wie zufrieden waren Sie mit unserer Arbeit?</p>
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
  thumbnail: /^https:\/\/a\.storyblok\.com\/f\/.+\.(?:jpg|jpeg|png|webp)$/i.test(image.filename) ? image.filename + '/m/360x0/filters:format(webp):quality(78)' : image.filename
})));

const contactStore = useContactFormStore();

const route = useRoute();
const { id: service } = route.params;

const plans = {
  'wohnungsrenovierung-berlin': ['Wohnung renovieren', 'Streichen', 'Spachteln', 'Tapeten entfernen', 'Boden erneuern', 'Bad modernisieren', 'Komplettsanierung'],
  'renovierung-hausverwaltungen-berlin': ['Leerwohnung vorbereiten', 'Räumung', 'Wände ausbessern', 'Anstrich', 'Boden erneuern', 'Übergabe vorbereiten'],
  'badsanierung-berlin': ['Bad sanieren', 'Rückbau', 'Fliesen', 'Dusche', 'Waschtisch', 'Komplettes Bad'],
  'entruempelung-berlin': ['Räumung planen', 'Wohnung', 'Keller', 'Dachboden', 'Garage', 'Möbel demontieren'],
  'trockenbau': ['Trockenbau planen', 'Trennwand', 'Decke', 'Dämmung', 'Türöffnung', 'Spachteln']
}
const plan = computed(() => plans[route.params.id])
const works = ref([])
const size = ref('')
const rate = ref('')
const purpose = ref('')
const split = ref(50)
const tips = {
  'Eigenheim': 'Wenn Sie während der Arbeiten in der Wohnung bleiben, nennen Sie uns bitte die Räume, die jederzeit nutzbar sein müssen.',
  'Wohnungskauf': 'Wann bekommen Sie die Schlüssel und wann möchten Sie einziehen? Mit einem Grundriss und diesen beiden Terminen können wir die Reihenfolge der Arbeiten besprechen.',
  'Vermietung': 'Bei einem Mieterwechsel helfen uns das Auszugsdatum und der geplante Einzug. Sagen Sie uns, welche Böden und Einbauten erhalten bleiben sollen.',
  'Hausverwaltung': 'Für die Freigabe durch den Eigentümer können Sie notwendige Reparaturen und optionale Verbesserungen getrennt anfragen. Nennen Sie uns bitte auch den Zugang zur Wohnung und den Übergabetermin.'
}
const unitLabel = computed(() => route.params.id === 'trockenbau' ? 'Wand- oder Deckenfläche' : route.params.id === 'badsanierung-berlin' ? 'Badfläche' : 'Wohnfläche')
const hasBudget = computed(() => ['wohnungsrenovierung-berlin','renovierung-hausverwaltungen-berlin','badsanierung-berlin'].includes(route.params.id))
const budget = computed(() => size.value > 0 && size.value <= 10000 && rate.value > 0 && rate.value <= 100000 ? (size.value * rate.value).toLocaleString('de-DE',{style:'currency',currency:'EUR'}) : '')
const comparison = computed(() => route.params.id === 'wohnungsrenovierung-berlin' ? [["Offener Treppenaufgang unter der Dachschräge vor der Montage der Holzlamellen","https://a.storyblok.com/f/313619/1126x2000/98828d1792/mehdico-treppe-vorher.jpg"],["Fertige Abtrennung mit senkrechten Holzlamellen am Treppenaufgang unter der Dachschräge","https://a.storyblok.com/f/313619/1126x2000/2cb6bad528/mehdico-treppe-nachher.jpg"]] : route.params.id === 'wasserschadensanierung-berlin' ? [["Wasserschaden – vorher","https://a.storyblok.com/f/313619/750x1000/94bbffb792/photo-2025-05-07-15-09-11.jpg"],["Wasserschaden – nachher","https://a.storyblok.com/f/313619/1200x1600/e30a9cd25d/photo-2025-05-07-15-09-11-1.jpg"]] : null)
watch(() => route.params.id, () => { works.value = []; size.value = ''; rate.value = ''; purpose.value = ''; split.value = 50 })
function preparePlan() {
  setContactService()
  const lines = [plan.value[0], purpose.value, works.value.join(', '), size.value > 0 && size.value <= 10000 && (unitLabel.value + ' ca. ' + size.value + ' m²'), hasBudget.value && budget.value && ('Mein Budget: ' + budget.value)].filter(Boolean)
  const message = 'Ich bitte um ein Angebot für folgendes Projekt: ' + lines.join(' · ') + '.'
  if (!contactStore.message.includes(message) && (contactStore.message.length + message.length + 2 <= 8000)) contactStore.updateMessage([contactStore.message,message].filter(Boolean).join('\n\n'))
}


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
