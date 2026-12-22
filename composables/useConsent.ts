/**
 * Cookie consent (DSGVO / TTDDG) for the Google services: the Google tag (Analytics + Google Ads
 * with ad cookies and personalised ads) and the Google Maps embed (GuiMapBox).
 *
 * nuxt-gtag runs with `initMode: 'manual'` (nuxt.config.ts), so nothing is requested from
 * googletagmanager.com until the visitor clicks "Alle akzeptieren" in SiteConsentBanner.
 * The choice is kept in a first-party cookie (technically necessary, so it needs no consent
 * itself) and can be changed at any time via "Cookie-Einstellungen" in the footer.
 *
 * plugins/consent.client.ts applies a stored choice on every page load.
 */
export type ConsentChoice = 'all' | 'necessary'

const CONSENT_COOKIE = 'mehdico_consent'
// Ask again after 6 months
const CONSENT_MAX_AGE = 60 * 60 * 24 * 180

const isChoice = (value: unknown): value is ConsentChoice => value === 'all' || value === 'necessary'

/** Google consent mode signals covered by "Alle akzeptieren" */
const consentSignals = (state: 'granted' | 'denied') => ({
  analytics_storage: state,
  ad_storage: state,
  ad_user_data: state,
  ad_personalization: state,
})

/**
 * Deletes Google tag cookies (_ga, _ga_<id>, _gid, _gat, _gcl_au, _gac_…) for the current host
 * and its parent domains, plus the Google Ads localStorage entry (_gcl_ls).
 */
function removeAnalyticsCookies() {
  if (!import.meta.client) return

  // Google Ads also keeps conversion data in localStorage (_gcl_ls)
  try {
    for (const key of Object.keys(localStorage)) {
      if (/^_(ga|gcl)/.test(key)) localStorage.removeItem(key)
    }
  }
  catch {
    // localStorage unavailable (private mode / blocked): nothing to clean up
  }

  const names = document.cookie
    .split(';')
    .map(part => part.split('=')[0]?.trim())
    .filter((name): name is string => !!name && /^_(ga|gid|gat|gcl|gac)/.test(name))
  if (!names.length) return

  // GA sets its cookies on the highest possible domain (e.g. ".mehdi-co.com"), so try every level
  const labels = location.hostname.split('.')
  const domains = ['']
  for (let i = 0; i < labels.length - 1; i++) {
    const domain = labels.slice(i).join('.')
    domains.push(`; domain=${domain}`, `; domain=.${domain}`)
  }

  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
    }
  }
}

export function useConsent() {
  const nuxtApp = useNuxtApp()
  const gtagId = (useRuntimeConfig().public.gtag as { id?: string } | undefined)?.id
  const { gtag, initialize, enableAnalytics, disableAnalytics } = useGtag()

  const cookie = useCookie<string | null>(CONSENT_COOKIE, {
    default: () => null,
    maxAge: CONSENT_MAX_AGE,
    sameSite: 'lax',
    path: '/',
  })

  // Shared by the banner, the footer link and the plugin
  const choice = useState<ConsentChoice | null>('consent-choice', () => (isChoice(cookie.value) ? cookie.value : null))
  const settingsOpen = useState<boolean>('consent-settings-open', () => false)

  const hasDecided = computed(() => choice.value !== null)
  /** "Alle akzeptieren": Google tag + Google Maps may load */
  const allAccepted = computed(() => choice.value === 'all')
  const isBannerVisible = computed(() => !hasDecided.value || settingsOpen.value)

  /** Loads gtag.js. Only ever called after the visitor accepted. */
  function loadAnalytics() {
    if (!import.meta.client || !gtagId) return
    // Production only. A deliberate QA visit stays untracked in this tab.
    if (!['www.mehdi-co.com', 'mehdi-co.com'].includes(location.hostname)) return
    const qa = new URLSearchParams(location.search).get('mehdico_test')
    try {
      if (qa === '1') sessionStorage.setItem('mehdico_test', '1')
      if (qa === '0') sessionStorage.removeItem('mehdico_test')
      if (sessionStorage.getItem('mehdico_test') === '1') return
    } catch {
      if (qa === '1') return
    }
    enableAnalytics()
    gtag('consent', 'update', consentSignals('granted'))
    // initialize() calls useHead, which needs the Nuxt context (click handlers have none)
    nuxtApp.runWithContext(() => initialize())
  }

  /** Stops tracking if gtag.js is already running on this page and removes its cookies. */
  function stopAnalytics() {
    if (!import.meta.client) return
    if (gtagId) {
      disableAnalytics()
      gtag('consent', 'update', consentSignals('denied'))
    }
    removeAnalyticsCookies()
  }

  function setChoice(value: ConsentChoice) {
    cookie.value = value
    choice.value = value
    settingsOpen.value = false

    if (value === 'all') loadAnalytics()
    else stopAnalytics()
  }

  /** Applies the stored choice on page load (see plugins/consent.client.ts). */
  function applyStoredChoice() {
    if (allAccepted.value) loadAnalytics()
    // No consent (yet): also clears _ga cookies set before the consent banner existed
    else removeAnalyticsCookies()
  }

  return {
    choice: readonly(choice),
    hasDecided,
    allAccepted,
    isBannerVisible,
    acceptAll: () => setChoice('all'),
    acceptNecessary: () => setChoice('necessary'),
    openSettings: () => { settingsOpen.value = true },
    closeSettings: () => { settingsOpen.value = false },
    applyStoredChoice,
  }
}
