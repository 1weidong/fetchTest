export default defineNuxtConfig({
  ssr: true,

  devtools: {
    enabled: false,
  },

  routeRules: {
    '/ssr': {
      ssr: true,
      cache: false,
      headers: {
        'cache-control': 'no-store',
      },
    },

    '/csr': {
      ssr: false,
      cache: false,
      headers: {
        'cache-control': 'no-store',
      },
    },

    '/static': {
      prerender: true,
    },

    '/swr': {
      swr: 10,
    },
  },

  nitro: {
    preset: 'node-server',

    prerender: {
      crawlLinks: false,
      routes: ['/static'],
    },
  },
})