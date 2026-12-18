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
      <button class="btn btn-primary sm:col-span-2" type="submit">
        {{ notification.isLoading ? 'Wird gesendet …' : 'Anfrage senden' }}
      </button>
    </fieldset>
  </form>
</template>

<script setup lang="ts">
const form = useContactFormStore()
const notification = useNotificationStore()
const attempted = ref(false)
const { sendForm, errors } = useFormHandler()
const services = computed(() => [...new Set([form.service, ...form.availableServices].filter(Boolean))])
async function submit() {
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
