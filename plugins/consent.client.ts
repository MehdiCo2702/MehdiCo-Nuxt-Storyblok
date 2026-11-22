// Loads Google Analytics on page load only if the visitor already accepted it (see composables/useConsent.ts).
// Module plugins (incl. nuxt-gtag's client plugin) run before app plugins, so gtag is set up by now.
export default defineNuxtPlugin({
  name: 'consent',
  setup() {
    useConsent().applyStoredChoice()
  },
})
