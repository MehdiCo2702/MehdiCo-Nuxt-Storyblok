/**
 * Workaround: on error pages Nuxt builds `payload.error` from the request query, which is an
 * object without a prototype. Pinia's payload reducer (pinia 2.3.1) calls `obj.hasOwnProperty`
 * on it and crashes, turning every 404 into a 500. Copying it into a plain object avoids that.
 * Can be removed once pinia/@pinia/nuxt are upgraded to a version that handles this.
 */
export default defineNuxtPlugin({
  name: 'plain-error-payload',
  enforce: 'pre',
  setup(nuxtApp) {
    const error = nuxtApp.payload.error
    if (error && typeof error === 'object' && Object.getPrototypeOf(error) === null) {
      nuxtApp.payload.error = { ...error } as typeof error
    }
  },
})
