// @ts-ignore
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
  
  // devServer: {
  //   https: {
  //     key: './localhost-key.pem',
  //     cert: './localhost.pem'
  //   }
  // },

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
  ],

  runtimeConfig: {
    nmUser: process.env.NUXT_nmUser,
    nmPass: process.env.NUXT_nmPass,
    nmHost: process.env.NUXT_nmHost,
    nmPort: process.env.NUXT_nmPort,
    nmSecure: process.env.NUXT_nmSecure,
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