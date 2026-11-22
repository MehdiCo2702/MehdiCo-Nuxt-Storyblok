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
  },

  routeRules: {
    // The previous setup served a sitemap index here; keep the old URL working
    '/sitemap_index.xml': { redirect: { to: '/sitemap.xml', statusCode: 301 } },
  },

  // Robots configuration
  robots: {
    enabled: true,
    allow: ['/'],
    disallow: ['/emailpreview'],
  },

  // Schema.org configuration for organization identity
  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'MehdiCo',
      url: 'https://www.mehdi-co.com',
      logo: 'https://www.mehdi-co.com/logo.png', // Update with actual logo path
      description: 'Ihr vertrauenswürdiger Partner für Umzugs- und Handwerksdienstleistungen in Berlin und Brandenburg',
      address: {
        '@type': 'PostalAddress',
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

  gtag: {
    id: process.env.NUXT_gtagId,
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
    head: {
      title: 'Mehdi-Co',
      titleTemplate: '%s Mehdi-Co',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'keywords', content: 'Umzug, Küchenmontage, Malerarbeiten, Laminatverlegung, Entrümpelung, Sanitärarbeiten, Schränke, Schlafzimmer, Abfallentsorgung, Trockenbau, An- und Verkauf, Elektriker-Dienste' },
        { name: 'author', content: 'Fadel Mehdi' },
        { property: 'og:title', content: 'Mehdi-Co' },
        { property: 'og:description', content: 'Mehdi-Co - Ihr vertrauenswürdiger Partner für Umzugs- und Handwerksdienstleistungen' },
        { property: 'og:image', content: '/logoHeart.svg' },
        { property: 'og:url', content: 'https://www.mehdi-co.com' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@MehdiCo' },
        { name: 'twitter:title', content: 'Mehdi-Co' },
        { name: 'twitter:description', content: 'Mehdi-Co - Ihr vertrauenswürdiger Partner für Umzugs- und Handwerksdienstleistungen' },
        { name: 'twitter:image', content: '/logoHeart.svg' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/logoHeart.svg' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap' },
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