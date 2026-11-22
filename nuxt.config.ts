import fs from 'fs';
import path from 'path';

const keyPath = path.resolve(__dirname, './localhost-key.pem');
const certPath = path.resolve(__dirname, './localhost.pem');

export default defineNuxtConfig({
  css: [
    '@/assets/css/roboto.css',
    '@/assets/css/tailwind.scss',
  ],
  devtools: { enabled: true },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use 'sass:math';
            @use '@/assets/css/variables.scss' as *;
          `,
          silenceDeprecations: ['legacy-js-api'],
        },
      },
    },
  },
  
  ...(fs.existsSync(keyPath) && fs.existsSync(certPath) && {
    devServer: {
      https: {
        key: fs.readFileSync(keyPath, 'utf8'),
        cert: fs.readFileSync(certPath, 'utf8'),
      }
    }
  }),

  // Nitro configuration for Vercel
  nitro: {
    preset: 'vercel',
  },

  modules: [
    '@storyblok/nuxt',
    '@nuxtjs/tailwindcss',
    'nuxt-headlessui',
    'nuxt-icon-tw',
    '@pinia/nuxt',
    '@pinia-plugin-persistedstate/nuxt',
    '@nuxtjs/leaflet',
    'nuxt-viewport',
    '@nuxt/image',
    '@formkit/auto-animate',
    '@vee-validate/nuxt',
    'nuxt-nodemailer',
    '@hypernym/nuxt-anime',
    // @nuxtjs/seo 3.x installs its sub-modules via `moduleDependencies`, which Nuxt 3.17 ignores,
    // so they have to stay listed explicitly until Nuxt is upgraded.
    '@nuxtjs/seo',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-og-image',
    'nuxt-schema-org',
    'nuxt-gtag'
  ],

  // Nuxt SEO Site Config - shared configuration for all SEO modules.
  // Must match the primary domain on Vercel (www.mehdi-co.com redirects to mehdi-co.com).
  site: {
    url: 'https://mehdi-co.com',
    name: 'MehdiCo',
    description: 'Ihr vertrauenswürdiger Partner für Umzugs- und Handwerksdienstleistungen',
    defaultLocale: 'de',
  },

  // Sitemap: built entirely from published Storyblok stories (see server/api/__sitemap__/urls.ts),
  // so it only lists pages that actually exist, with real lastmod dates.
  sitemap: {
    sources: ['/api/__sitemap__/urls'],
    excludeAppSources: true,
    // Pages that live in code instead of Storyblok
    urls: ['/datenschutz'],
  },

  routeRules: {
    // The previous setup served a sitemap index here; keep the old URL working
    '/sitemap_index.xml': { redirect: { to: '/sitemap.xml', statusCode: 301 } },
    // Renamed Storyblok slugs: keep old URLs (Google index, bookmarks, cached links) working
    '/service/fliessenarbeiten': { redirect: { to: '/service/fliesenarbeiten', statusCode: 301 } },
  },

  // Robots configuration
  robots: {
    enabled: true,
    allow: ['/'],
    disallow: ['/emailpreview'],
  },

  // Schema.org identity: local trade business (name + url come from `site`).
  // Contact data mirrors the Impressum in Storyblok – keep both in sync.
  schemaOrg: {
    identity: {
      type: 'LocalBusiness',
      '@type': ['Organization', 'LocalBusiness', 'HomeAndConstructionBusiness'],
      logo: '/logo.png',
      image: '/logo.png',
      description: 'Ihr vertrauenswürdiger Partner für Umzugs- und Handwerksdienstleistungen in Berlin und Brandenburg',
      telephone: '+49 172 6678684',
      email: 'info@mehdi-co.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Klixstraße 33b',
        postalCode: '13403',
        addressLocality: 'Berlin',
        addressRegion: 'Berlin',
        addressCountry: 'DE',
      },
      areaServed: [
        { '@type': 'City', name: 'Berlin' },
        { '@type': 'State', name: 'Brandenburg' },
      ],
    },
  },

  // OG Image configuration
  ogImage: {
    enabled: true,
    defaults: {
      component: 'MehdiCo', // Default template
      width: 1200,
      height: 630,
    },
  },

  runtimeConfig: {
    nmUser: process.env.NUXT_nmUser,
    nmPass: process.env.NUXT_nmPass,
    nmHost: process.env.NUXT_nmHost,
    nmPort: process.env.NUXT_nmPort,
    nmSecure: process.env.NUXT_nmSecure,
    gtagId: process.env.NUXT_gtagId,
    public: {
      storyBlokVersion: process.env.NUXT_storyBlokVersion,
    }
  },

  nodemailer: {
    from: '"MehdiCo Anfrage" <anfrage@mehdi-co.com>',
    host: process.env.NUXT_nmHost,
    port: Number(process.env.NUXT_nmPort),
    secure: process.env.NUXT_nmSecure === 'true',
    auth: {
      user: process.env.NUXT_nmUser,
      pass: process.env.NUXT_nmPass,
    },
  },

  // DSGVO: gtag.js is NOT loaded on page load. composables/useConsent.ts calls `initialize()`
  // only after the visitor clicks "Alle akzeptieren" in the consent banner (SiteConsentBanner).
  gtag: {
    id: process.env.NUXT_gtagId,
    initMode: 'manual',
    // The GT- tag also forwards to Google Ads (AW-…). These defaults only take effect once gtag.js
    // is loaded, which happens exclusively after "Alle akzeptieren" – so everything is granted then,
    // including Ads cookies and personalised ads. Withdrawing consent sets all four back to 'denied'
    // (composables/useConsent.ts).
    initCommands: [
      ['consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
      }],
    ],
  },

  veeValidate: {
    autoImports: true,
    componentNames: {
      Form: 'VeeForm',
      Field: 'VeeField',
      FieldArray: 'VeeFieldArray',
      ErrorMessage: 'VeeErrorMessage',
    },
  },

  storyblok: {
    accessToken: 'uObnIUnvMaAoVIrpXDLtHQtt',
    apiOptions: {
      region: 'EU' // Set 'US' if your space is created in US region (EU default)
    },
  },

  postcss: {
    plugins: {
      'postcss-import': {},
      'tailwindcss/nesting': {},
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  
  headlessui: {
    prefix: 'Headless',
  },

  plugins: [
    '~/plugins/flyonui.client.ts',
  ],

  compatibilityDate: '2024-11-18',

  app: {
    // "Malerarbeiten in Berlin" -> "Malerarbeiten in Berlin | MehdiCo".
    // og:title/description/url/image are set per page in composables/useStoryblokSeo.ts.
    head: {
      titleTemplate: '%s | MehdiCo',
      htmlAttrs: { lang: 'de' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'keywords', content: 'Umzug, Küchenmontage, Malerarbeiten, Laminatverlegung, Entrümpelung, Sanitärarbeiten, Schränke, Schlafzimmer, Abfallentsorgung, Trockenbau, An- und Verkauf, Elektriker-Dienste' },
        { name: 'author', content: 'Fadel Mehdi' },
        { name: 'theme-color', content: '#3070ff' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@MehdiCo' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/logoHeart.svg' },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48x48.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        // Roboto is self-hosted via assets/css/roboto.css (no Google Fonts request, DSGVO)
      ],
    },
    pageTransition: {
      name: 'page',
      mode: 'out-in',
    },
    layoutTransition: {
      name: 'layout',
      mode: 'out-in',
    },
  }
})