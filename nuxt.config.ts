// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: { enabled: true },

  devServer: {
    port: 1000,
    host: '0.0.0.0'
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'zh-CN'
      },
    },
  },

  runtimeConfig: {
    apiSecret: '',

    public: {
      appEnv: 'development',

      mainApiBase: '/api',
      catalogApiBase: '/api',
      pricingApiBase: '/api',
    }
  },

  modules: [
    '@nuxt/eslint',
    '@pinia/nuxt'
  ],

  css: [
    '@/assets/css/main.css'
  ],

  vite: {
    plugins: [
      tailwindcss(),
    ]
  }
})
