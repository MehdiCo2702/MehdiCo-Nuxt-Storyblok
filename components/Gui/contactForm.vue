<template>
  <form class="mx-auto w-full lg:w-4/5 mt-4" novalidate @submit.prevent="submit">
    <fieldset class="grid min-w-0 grid-cols-1 sm:grid-cols-2 gap-4" :disabled="notification.isLoading">
      <legend class="mb-4">Für eine Rückmeldung reicht Ihre Telefonnummer oder E-Mail-Adresse.</legend>
      <label class="sm:col-span-2">Ihr Name
        <input v-model.trim="form.name" autocomplete="name" maxlength="120" required />
        <span v-if="attempted && errors.name">{{ errors.name }}</span>
      </label>
      <label>Telefonnummer
        <input v-model.trim="form.phone" type="tel" autocomplete="tel" maxlength="26" />
        <span v-if="attempted && errors.phone">{{ errors.phone }}</span>
      </label>
      <label>E-Mail
        <input v-model.trim="form.email" type="email" autocomplete="email" maxlength="254" />
        <span v-if="attempted && errors.email">{{ errors.email }}</span>
      </label>
      <label class="sm:col-span-2">Leistung (optional)
        <select v-model="form.service">
          <option value="">Bitte auswählen</option>
          <option v-for="name in services" :key="name" :value="name">{{ name }}</option>
        </select>
      </label>
      <label>PLZ des Projekts (optional)
        <input v-model.trim="form.postcode" inputmode="numeric" maxlength="5" autocomplete="postal-code" />
        <span v-if="attempted && errors.postcode">{{ errors.postcode }}</span>
      </label>
      <label>Wunschzeitraum (optional)
        <input v-model.trim="form.timeframe" maxlength="100" placeholder="z. B. Anfang Februar" />
      </label>
      <label class="sm:col-span-2">Projektbeschreibung
        <textarea v-model="form.message" rows="5" placeholder="Was soll gemacht werden? Wie groß ist die Fläche?"
          required minlength="10" maxlength="8000"></textarea>
        <span v-if="attempted && errors.message">{{ errors.message }}</span>
      </label>
      <div class="sm:col-span-2 min-w-0">
        <label>Projektfotos (optional)
          <input class="file-input w-full" type="file" multiple accept="image/jpeg,image/png,image/webp" :disabled="processing" @change="selectPhotos" />
        </label>
        <p class="text-sm mt-1">Bis zu drei Bilder (JPG, PNG, WebP) mit je maximal 12 MB. Bitte keine Personen oder Dokumente zeigen. Die Bilder werden auf Ihrem Gerät verkleinert und beim Absenden per E-Mail an MehdiCo übermittelt.</p>
        <p role="status" class="mt-2">{{ processing ? 'Fotos werden vorbereitet …' : photoError || (form.projectPhotos?.length ? 'Ausgewählte Fotos (' + form.projectPhotos.length + ')' : '') }}</p>
        <div v-if="form.projectPhotos?.length" class="flex flex-wrap gap-2 my-2">
          <img v-for="(pic,i) in form.projectPhotos" :key="i" :src="'data:image/jpeg;base64,' + pic" :alt="'Projektfoto ' + (i+1)" class="w-16 h-16 object-cover rounded" />
        </div>
        <button v-if="form.projectPhotos?.length || photoError" class="underline py-2" type="button" @click="clearPhotos">Ohne Fotos fortfahren</button>
      </div>
      <button :disabled="processing || !!photoError" class="btn btn-primary sm:col-span-2" type="submit">
        {{ notification.isLoading ? 'Wird gesendet …' : 'Anfrage senden' }}
      </button>
    </fieldset>
  </form>
</template>

<script setup lang="ts">
const form = useContactFormStore() as ReturnType<typeof useContactFormStore> & { projectPhotos?: string[] }
const processing = ref(false)
const photoError = ref('')
function clearPhotos() {
  form.projectPhotos = []
  photoError.value = ''
}
onBeforeUnmount(clearPhotos)
async function selectPhotos(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files || [])
  if (!files.length) return
  input.value = ''
  clearPhotos()
  processing.value = true
  try {
    if (files.length > 3) throw Error()
    const result: string[] = []
    for (const file of files) {
      if (!['image/jpeg','image/webp','image/png'].includes(file.type) || file.size > 12000000) throw Error()
      const image = await createImageBitmap(file)
      const canvas = document.createElement('canvas')
      const ratio = Math.min(1, 1440 / Math.max(image.width, image.height))
      canvas.width = Math.max(1, Math.round(image.width * ratio))
      canvas.height = Math.max(1, Math.round(image.height * ratio))
      const ctx = canvas.getContext('2d')!
      ctx.fillStyle = '#fff'
      ctx.fillRect(0,0,canvas.width,canvas.height)
      ctx.drawImage(image,0,0,canvas.width,canvas.height)
      image.close()
      let data = ''
      for (const quality of [0.8,0.65,0.48]) {
        data = canvas.toDataURL('image/jpeg',quality).split(',')[1]
        if (data && data.length <= 880000) break
      }
      if (!data || data.length > 880000) throw Error()
      result.push(data)
    }
    if (input.isConnected) form.projectPhotos = result
  } catch {
    photoError.value = 'Keine Fotos angehängt. Bitte kleinere Bilder auswählen oder ohne Fotos fortfahren.'
  } finally { processing.value = false }
}
const notification = useNotificationStore()
const attempted = ref(false)
const { sendForm, errors } = useFormHandler()
const services = computed(() => [...new Set([form.service, ...form.availableServices].filter(Boolean))])
async function submit() {
  if (processing.value || photoError.value) return
  attempted.value = true
  if (await sendForm()) attempted.value = false
}
</script>

<style scoped>
label { display: grid; align-content: start; gap: .35rem; min-width: 0; }
input, textarea, select {
  @apply bg-base-100 text-base-content border border-base-300 rounded-lg;
  width: 100%; min-width: 0; padding: .8rem; font-size: 16px;
}
label span { @apply text-error text-sm; }
</style>
