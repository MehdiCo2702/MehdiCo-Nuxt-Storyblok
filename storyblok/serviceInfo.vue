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
          <h2 class="text-xl font-semibold">{{ plan[0] }} – Pauschalangebot anfragen</h2>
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
            <label v-if="showPurpose" class="min-w-0">Anlass (optional)
              <select v-model="purpose" class="select select-bordered block w-full mt-1 text-base"><option value="">Bitte wählen</option><option v-for="(_,key) in tips" :key="key">{{ key }}</option></select>
            </label>
            <label class="min-w-0">{{ unitLabel }} in m² (optional)
              <input v-model.number="size" type="number" min="0.01" step="any" max="10000" inputmode="decimal" class="input input-bordered block w-full mt-1 text-base" placeholder="Fläche in m²">
            </label>
          </div>
          <p v-if="works.includes('Decke abhängen')" class="mt-3 text-base" aria-live="polite">Bitte ergänzen Sie im nächsten Schritt die aktuelle Raumhöhe, die gewünschte Abhängung und die Anzahl der geplanten Leuchten. Eine Skizze reicht aus.</p>
          <p v-if="purpose" class="mt-3 text-base" aria-live="polite">{{ tips[purpose] }}</p>
          <p v-if="route.params.id === 'wohnungsaufloesung'" class="mt-3 text-base">Was soll in der Wohnung bleiben? Nennen Sie uns im Formular auch den Ortsteil, die Etage, den Zugang zum Aufzug und den Übergabetermin.</p>
          <p v-if="route.params.id === 'entruempelung-berlin'" class="mt-3">Ergänzen Sie im Formular bitte die Etage, den Zugang zum Aufzug und besonders schwere Gegenstände.</p>
          <p class="mt-4 text-base">Die Fläche hilft uns, den Aufwand einzuschätzen. Nach Klärung der Arbeiten erhalten Sie ein individuelles Pauschalangebot.</p>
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
              <div v-if="route.params.id === 'wohnungsrenovierung-berlin'">
                <h2 class="text-xl font-semibold">Was soll im Pauschalangebot enthalten sein?</h2>
                <p>Wenn Sie eine Wohnung in Berlin vor dem Einzug renovieren lassen, trennen Sie feste Arbeiten von möglichen Extras. Ein Beispiel für Ihre Anfrage:</p>
                <p>„Bitte streichen Sie alle Zimmer und verlegen Sie Vinyl im Flur. Die Küche bleibt stehen. Was würde es zusätzlich kosten, die Wohnzimmerdecke für Einbauspots abzuhängen?“</p>
                <p>Im <a href="#projektplan">Anfrageformular für die Wohnungsrenovierung</a> können Sie die Arbeiten auswählen. Ergänzen Sie im nächsten Schritt, welche Positionen wir separat anbieten sollen. Für eine <NuxtLink to="/service/trockenbau">abgehängte Decke</NuxtLink> nennen Sie uns bitte auch die Raumhöhe.</p>
                <h2 class="text-xl font-semibold">Welche Maße helfen beim Tapezieren?</h2>
                <p>Ein Zimmer mit 4 × 5 Metern hat 20 m² Bodenfläche. Bei 2,50 Metern Raumhöhe ergeben die vier Wände zusammen 45 m² vor Abzug der Fenster und Türen. Für ein erstes Angebot zum <NuxtLink to="/service/malerarbeiten">Tapezieren und Streichen</NuxtLink> reichen die Raummaße und ein Foto der alten Tapete.</p>
              </div>
              <div v-else-if="route.params.id === 'badsanierung-berlin'">
                <h2 class="text-xl font-semibold">Kann der alte Fliesenboden bleiben?</h2>
                <p>Eine zweite Schicht erhöht den Boden. Besonders an Türschwellen und am Duschablauf kann schon wenig Platz fehlen. Wir prüfen vor den <NuxtLink to="/service/fliesenarbeiten">Fliesenarbeiten</NuxtLink>, ob der Belag fest sitzt und wie sich die Abdichtung anschließen lässt. Ein Foto vom Übergang zum Flur hilft bei der Vorbereitung.</p>
              </div>
              <div v-else-if="route.params.id === 'wohnungsaufloesung'">
                <h2 class="text-xl font-semibold">Wohnungsauflösung in Müggelheim, Mahlsdorf und im Märkischen Viertel</h2>
                <p>Bei einem Grundstück in Müggelheim oder Mahlsdorf hilft ein Foto vom Weg zwischen Gartenhaus und Straße. Gibt es Stufen, ein schmales Tor oder einen langen Weg ums Haus? Nennen Sie uns die engste Stelle, damit wir einschätzen können, welche Möbel wir vor dem Abtransport zerlegen müssen.</p>
                <p>Für eine Wohnung im Märkischen Viertel klären Sie am besten vorab mit der Hausverwaltung, ob der Aufzug für den Transport reserviert werden muss. Wenn Sie den Termin schon kennen, geben Sie das Zeitfenster direkt in Ihrer Anfrage an.</p>
                <h2 class="text-xl font-semibold">Was muss bis zur Schlüsselübergabe fertig sein?</h2>
                <p>Vergleichen Sie die vereinbarten Arbeiten mit dem Übergabeprotokoll. Soll die Einbauküche bleiben, während wir die übrigen Möbel abtransportieren? Markieren Sie auf Fotos, was wir stehen lassen sollen. Für die <NuxtLink to="/service/renovierung-hausverwaltungen-berlin">Renovierung vor der Neuvermietung</NuxtLink> können Sie Anstrich und Bodenarbeiten getrennt von der Räumung anfragen.</p>
              </div>
              <div v-else-if="route.params.id === 'laminatverlegung'">
                <h2 class="text-xl font-semibold">Erst streichen oder den Boden verlegen?</h2>
                <p>Wenn der alte Belag entfernt wird, planen wir staubige Vorarbeiten und den Anstrich vor dem neuen Laminat ein. So bleibt der fertige Boden vor Farbspritzern geschützt. Bei der <NuxtLink to="/service/wohnungsrenovierung-berlin">Renovierung mehrerer Zimmer</NuxtLink> können Sie die Räume und die gewünschte Reihenfolge angeben.</p>
              </div>
              <div v-else-if="route.params.id === 'trockenbau'">
                <h2 class="text-xl font-semibold">Decke abhängen in Berlin – wie viel Raumhöhe bleibt?</h2>
                <p>Ist Ihr Wohnzimmer heute 2,75 m hoch und soll die fertige Decke 12 cm tiefer liegen, bleiben 2,63 m. Ob diese Abhängung ausreicht, hängt unter anderem von der Unterkonstruktion, den Leitungen und der Einbautiefe der Leuchten ab. Ein Foto der vorhandenen Decke und die Modellbezeichnung der Spots helfen bei der Planung.</p>
                <p>Bei einem offenen Grundriss können Sie auch nur den Küchenbereich abhängen lassen. Markieren Sie die gewünschte Kante auf dem Grundriss. So können wir die seitliche Verkleidung und den Übergang zur alten Decke im Angebot berücksichtigen. <a href="#projektplan">Trockenbau anfragen</a></p>
                <h2 class="text-xl font-semibold">Was gehört zur neuen Trennwand?</h2>
                <p>Für das Angebot helfen uns Länge und Höhe der Wand sowie die geplante Türposition. Soll die Wand später ein Regal tragen? Zeigen Sie uns auf einer Skizze, wo es hängen soll. Wenn wir auch die angrenzenden Wände streichen sollen, können Sie beides bei der <NuxtLink to="/service/wohnungsrenovierung-berlin">Wohnungsrenovierung in Berlin</NuxtLink> zusammen anfragen.</p>
              </div>
              <div v-else-if="route.params.id === 'moebelmontage'">
                <h2 class="text-xl font-semibold">Schrank abbauen, tapezieren und wieder aufbauen</h2>
                <p>Bleibt der Schrank im selben Zimmer, brauchen wir vor der Wand Platz für Leiter und Werkzeug. Schicken Sie uns ein Foto der Schrankfront und sagen Sie uns, ob der Schrank an der Wand befestigt ist. So können wir die Montage mit der <NuxtLink to="/service/wohnungsrenovierung-berlin">Wohnungsrenovierung in Berlin</NuxtLink> abstimmen.</p>
              </div>
              <div v-else-if="route.params.id === 'fliesenarbeiten'">
                <h2 class="text-xl font-semibold">Wie hoch wird der Übergang zum Flur?</h2>
                <p>Wenn in der Küche Fliesen und im Flur Vinyl verlegt werden, können die fertigen Böden unterschiedlich hoch sein. Bei einer <NuxtLink to="/service/wohnungsrenovierung-berlin">Wohnungsrenovierung in Berlin</NuxtLink> stimmen wir die Aufbauhöhen vor der Verlegung ab. Ein Foto der offenen Tür und die Stärke beider Beläge helfen bei der Planung.</p>
              </div>
              <div v-else-if="route.params.id === 'reparatur'">
                <h2 class="text-xl font-semibold">Einzelne Schäden oder ganze Räume erneuern?</h2>
                <p>Einzelne Bohrlöcher lassen sich oft punktuell schließen. Bei ausgeblichenen Wänden kann die ausgebesserte Stelle sichtbar bleiben. Wenn Sie mehrere Zimmer überarbeiten lassen möchten, können Sie für die <NuxtLink to="/service/wohnungsrenovierung-berlin">Renovierung Ihrer Wohnung</NuxtLink> die Arbeiten und die Wohnfläche direkt angeben.</p>
              </div>
              <div v-else-if="route.params.id === 'sanitaerdienste'">
                <h2 class="text-xl font-semibold">Wann sollten die Anschlüsse feststehen?</h2>
                <p>Wenn Küche und Bad gleichzeitig erneuert werden, helfen uns die Küchenzeichnung und der Badgrundriss schon vor dem Rückbau. So lässt sich bei der <NuxtLink to="/service/wohnungsrenovierung-berlin">Planung der Wohnungsrenovierung</NuxtLink> klären, an welchen Stellen die Wände bis zur Montage der Anschlüsse offen bleiben müssen.</p>
              </div>
            </div>
          </div>

          <!-- Booking Card -->
          <div class="lg:col-span-1">
            <div class="bg-base-100 ring-1 ring-base-300 shadow-xl rounded-lg p-6 relative">
              <h2 class="text-xl font-medium text-center">{{ blok?.card_title }}</h2>
              <div class="mt-4">
                <div v-if="!plan && (blok.service_cost || blok.cost_type)" class="flex items-baseline justify-between">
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
    ? ['Zu räumende Fläche in m²', 'Räume und Gegenstände', 'Etage und Aufzug']
    : /renovierung|sanierung|innenausbau/i.test(topic)
      ? ['Fläche in m²', 'Gewünschte Arbeiten']
      : ['Was soll gemacht werden?', 'Umfang oder Maße']
  const message = [plan.value ? 'Hallo MehdiCo, ich hätte gerne ein Pauschalangebot.' : 'Hallo MehdiCo, ich hätte gerne ein Angebot.', 'Leistung: ' + topic,
    'Ort oder PLZ: ', ...fields.map(field => field.endsWith('?') ? field : field + ': '), 'Wunschtermin: '].join('\n')
  return 'https://wa.me/491726678684?text=' + encodeURIComponent(message)
})

function renderServiceText(doc) {
  const html = renderRichText(doc) || ''
  const copy = route.params.id === 'wasserschadensanierung-berlin'
    ? html.replace('Die beiden Bilder zeigen eine Decke vor und nach der Instandsetzung.', 'Bei diesem Projekt haben wir eine beschädigte Decke instand gesetzt.')
    : html
  return copy.replace(/href="https:\/\/(?:www\.)?mehdi-co\.com\/(?!\/)/gi, 'href="/')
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

const images = computed(() => (props.blok?.Images ?? []).filter(image => {
  if (!image?.filename) return false
  // This pair belongs to the homepage comparison only.
  return route.params.id !== 'wasserschadensanierung-berlin' ||
    !['/94bbffb792/', '/e30a9cd25d/'].some(id => image.filename.includes(id))
}).map((image, index) => ({
  id: image.id,
  src: image.filename,
  alt: image.alt || `${props.blok?.hero_title || 'MehdiCo'} – Bild ${index + 1}`,
  thumbnail: /^https:\/\/a\.storyblok\.com\/f\/.+\.(?:jpg|jpeg|png|webp)$/i.test(image.filename) ? image.filename + '/m/360x0/filters:format(webp):quality(78)' : image.filename
})));

const contactStore = useContactFormStore();

const route = useRoute();
const { id: service } = route.params;

const plans = {
  'wohnungsrenovierung-berlin': ['Wohnung renovieren', 'Tapezieren', 'Streichen', 'Spachteln', 'Tapeten entfernen', 'Boden erneuern', 'Decke abhängen', 'Bad modernisieren', 'Komplettsanierung'],
  'renovierung-hausverwaltungen-berlin': ['Leerwohnung vorbereiten', 'Räumung', 'Wände ausbessern', 'Anstrich', 'Boden erneuern', 'Übergabe vorbereiten'],
  'badsanierung-berlin': ['Bad sanieren', 'Rückbau', 'Fliesen', 'Dusche', 'Waschtisch', 'Komplettes Bad'],
  'wohnungsaufloesung': ['Wohnungsauflösung planen', 'Wohnung', 'Kellerabteil', 'Dachboden', 'Garage', 'Gartenhaus', 'Küche demontieren', 'Anstrich nach der Räumung'],
  'entruempelung-berlin': ['Räumung planen', 'Wohnung', 'Keller', 'Dachboden', 'Garage', 'Möbel demontieren'],
  'malerarbeiten': ['Malerarbeiten planen', 'Tapeten entfernen', 'Spachteln', 'Tapezieren', 'Wände streichen', 'Decken streichen'],
  'fliesenarbeiten': ['Fliesenarbeiten planen', 'Alte Fliesen entfernen', 'Bodenfliesen', 'Wandfliesen', 'Fugen erneuern'],
  'trockenbau': ['Trockenbau planen', 'Trennwand', 'Decke abhängen', 'Dämmung', 'Türöffnung', 'Spachteln']
}
const plan = computed(() => plans[route.params.id])
const works = ref([])
const size = ref('')
const purpose = ref('')
const tips = {
  'Eigenheim': 'Wenn Sie während der Arbeiten in der Wohnung bleiben, nennen Sie uns bitte die Räume, die jederzeit nutzbar sein müssen.',
  'Wohnungskauf': 'Wann bekommen Sie die Schlüssel und wann möchten Sie einziehen? Mit einem Grundriss und diesen beiden Terminen können wir die Reihenfolge der Arbeiten besprechen.',
  'Vermietung': 'Bei einem Mieterwechsel helfen uns das Auszugsdatum und der geplante Einzug. Sagen Sie uns, welche Böden und Einbauten erhalten bleiben sollen.',
  'Hausverwaltung': 'Für die Freigabe durch den Eigentümer können Sie notwendige Reparaturen und optionale Verbesserungen getrennt anfragen. Nennen Sie uns bitte auch den Zugang zur Wohnung und den Übergabetermin.'
}
const unitLabel = computed(() => ['wohnungsaufloesung', 'entruempelung-berlin'].includes(route.params.id) ? 'Zu räumende Fläche' : ['trockenbau', 'malerarbeiten'].includes(route.params.id) ? 'Wand- oder Deckenfläche' : route.params.id === 'fliesenarbeiten' ? 'Fliesenfläche' : route.params.id === 'badsanierung-berlin' ? 'Badfläche' : 'Wohnfläche')
const showPurpose = computed(() => ['wohnungsrenovierung-berlin','renovierung-hausverwaltungen-berlin','badsanierung-berlin'].includes(route.params.id))
watch(() => route.params.id, () => { works.value = []; size.value = ''; purpose.value = '' })
function preparePlan() {
  setContactService()
  const lines = [plan.value[0], purpose.value, works.value.join(', '), size.value > 0 && size.value <= 10000 && (unitLabel.value + ' ca. ' + size.value + ' m²')].filter(Boolean)
  const message = 'Ich bitte um ein Pauschalangebot für folgendes Projekt: ' + lines.join(' · ') + '.'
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
