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
    '@hypernym/nuxt-anime'
  ],

  runtimeConfig: {
    nmUser: process.env.NUXT_nmUser,
    nmPass: process.env.NUXT_nmPass,
    nmHost: process.env.NUXT_nmHost,
    nmPort: process.env.NUXT_nmPort,
    nmSecure: process.env.NUXT_nmSecure,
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
        { hid: 'description', name: 'description', content: 'Mehdi-Co - Ihr vertrauenswürdiger Partner für Umzugs- und Handwerksdienstleistungen' },
        { name: 'keywords', content: 'Umzug, Küchenmontage, Malerarbeiten, Laminatverlegung, Entrümpelung, Sanitärarbeiten, Schränke, Schlafzimmer, Abfallentsorgung, Trockenbau, An- und Verkauf, Elektriker-Dienste' },
        { name: 'author', content: ['Mehdi-Co', 'Fadel Mehdi'] },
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