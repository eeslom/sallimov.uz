import process from 'node:process'

import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  modules: [
    'nuxt-og-image',
    '@unocss/nuxt',
    '@nuxt/image',
    '@nuxt/fonts',
    'nuxt-gtag',
    '@nuxtjs/i18n',
    '@nuxt/eslint',
    '@nuxt/scripts',
  ],

  imports: {
    polyfills: true,
  },

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      viewport: 'width=device-width, initial-scale=1.0',
    },
  },

  css: ['lenis/dist/lenis.css', '~/assets/css/main.css'],

  runtimeConfig: {
    botToken: process.env.BOT_TOKEN,
  },

  routeRules: {
    '**': { cache: false },
  },

  experimental: {
    payloadExtraction: false,
    renderJsonPayloads: true,
    typedPages: true,
    viewTransition: true,
  },

  compatibilityDate: '2025-07-15',

  nitro: {
    esbuild: {
      options: {
        target: 'esnext',
      },
    },
    prerender: {
      autoSubfolderIndex: false,
    },
  },

  vite: {
    optimizeDeps: {
      include: [
        'gsap',
        'lenis',
      ],
    },
    build: {
      cssMinify: 'esbuild',
    },
  },

  eslint: {
    config: {
      standalone: false,
      nuxt: {
        sortConfigKeys: true,
      },
    },
  },

  fonts: {
    families: [
      { name: 'Open Sans', preload: true },
    ],
  },

  gtag: {
    id: 'G-QGR9MM67ZG',
  },

  i18n: {
    strategy: 'prefix',
    locales: [
      {
        name: 'O‘zbek',
        file: 'uz.json',
        code: 'uz',
      },
      {
        name: 'English',
        file: 'en.json',
        code: 'en',
      },
      {
        name: 'Русский',
        file: 'ru.json',
        code: 'ru',
      },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      fallbackLocale: 'en',
    },
    defaultLocale: 'en',
  },

  image: {
    quality: 80,
    format: ['webp'],
  },

  prerender: {
    crawlLinks: true,
  },

  scripts: {
    defaultScriptOptions: {
      bundle: true,
    },
  },
})
