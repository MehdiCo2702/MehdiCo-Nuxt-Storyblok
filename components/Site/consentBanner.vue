<!--
  Cookie consent banner (DSGVO). Google Analytics + Google Ads (incl. ad cookies) are only loaded after "Alle akzeptieren",
  see composables/useConsent.ts. Reopened via "Cookie-Einstellungen" in the footer.
-->
<template>
  <Transition
    enter-active-class="motion-safe:transition motion-safe:duration-300 ease-out"
    enter-from-class="opacity-0 motion-safe:translate-y-4"
    leave-active-class="motion-safe:transition motion-safe:duration-200 ease-in"
    leave-to-class="opacity-0 motion-safe:translate-y-4"
  >
    <section
      v-if="isBannerVisible"
      class="fixed inset-x-0 bottom-0 z-[95] p-3 sm:p-4 pointer-events-none"
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      aria-describedby="consent-text"
      @keydown.esc="hasDecided && closeSettings()"
    >
      <div
        ref="panel"
        tabindex="-1"
        class="pointer-events-auto mx-auto w-full max-w-3xl max-h-[70vh] overflow-y-auto rounded-lg bg-base-100 text-base-content ring-1 ring-base-300 shadow-xl p-4 sm:p-6 focus:outline-none"
      >
        <div class="flex items-start gap-3 sm:gap-4">
          <span class="hidden sm:flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
              <path d="M8.5 8.5v.01M16 15.5v.01M12 12v.01M11 17v.01M7 14v.01" />
            </svg>
          </span>

          <div class="flex-1 min-w-0">
            <h2 id="consent-title" class="text-lg font-semibold">Cookies &amp; Datenschutz</h2>
            <p id="consent-text" class="mt-1 text-sm leading-relaxed text-base-content/80">
              Wir verwenden technisch notwendige Cookies, damit unsere Website funktioniert.
              Mit Ihrer Einwilligung nutzen wir zusätzlich Google&nbsp;Analytics (Statistik),
              Google&nbsp;Ads zur Messung des Werbeerfolgs und für personalisierte Werbung (Marketing)
              sowie Google&nbsp;Maps für die Karte unseres Servicegebiets. Dabei setzt Google Cookies,
              und Daten wie Ihre IP-Adresse werden an Google übermittelt und ggf. in den USA verarbeitet. Ihre Einwilligung ist freiwillig und jederzeit
              über „Cookie-Einstellungen“ im Seitenfuß widerrufbar.
              <NuxtLink to="/datenschutz" class="link link-primary whitespace-nowrap">Datenschutzerklärung</NuxtLink>
              ·
              <NuxtLink to="/agb-und-impressum" class="link link-primary whitespace-nowrap">Impressum</NuxtLink>
            </p>
            <p v-if="hasDecided" class="mt-2 text-sm font-medium">
              Aktuelle Auswahl:
              {{ allAccepted ? 'Alle akzeptiert' : 'Nur notwendige' }}
            </p>
          </div>

          <button
            v-if="hasDecided"
            type="button"
            class="btn btn-text btn-circle btn-sm shrink-0 -mt-1 -mr-1"
            aria-label="Cookie-Einstellungen schließen"
            @click="closeSettings"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Both choices are equally prominent: rejecting must be as easy as accepting -->
        <div class="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
          <button type="button" class="btn btn-outline btn-primary sm:min-w-44" @click="acceptNecessary">
            Nur notwendige
          </button>
          <button type="button" class="btn btn-primary sm:min-w-44" @click="acceptAll">
            Alle akzeptieren
          </button>
        </div>
      </div>
    </section>
  </Transition>
</template>

<script setup lang="ts">
const { hasDecided, allAccepted, isBannerVisible, acceptAll, acceptNecessary, closeSettings } = useConsent()

// When reopened from the footer, move keyboard focus into the banner
const panel = ref<HTMLElement | null>(null)
watch(isBannerVisible, async (visible) => {
  if (!visible || !hasDecided.value) return
  await nextTick()
  panel.value?.focus()
})
</script>
