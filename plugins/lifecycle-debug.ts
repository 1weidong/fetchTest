export default defineNuxtPlugin((nuxtApp) => {
  if (!import.meta.dev) {
    return
  }

  const environment = import.meta.server
    ? 'SSR'
    : 'CLIENT'

  const start = performance.now()

  function log(name: string) {
    console.info(`[Nuxt ${environment}]`, {
      hook: name,

      elapsed: Math.round(
        performance.now() - start,
      ),

      isHydrating: nuxtApp.isHydrating,
    })
  }

  log('plugin:setup')

  nuxtApp.hook('app:created', () => {
    log('app:created')
  })

  if (import.meta.server) {
    nuxtApp.hook('app:rendered', () => {
      log('app:rendered')
    })
  }

  if (import.meta.client) {
    nuxtApp.hook('app:beforeMount', () => {
      log('app:beforeMount')
    })

    nuxtApp.hook('app:mounted', () => {
      log('app:mounted')
    })

    nuxtApp.hook('app:suspense:resolve', () => {
      log('app:suspense:resolve')
    })

    nuxtApp.hook('page:start', () => {
      log('page:start')
    })

    nuxtApp.hook('page:finish', () => {
      log('page:finish')
    })
  }
})