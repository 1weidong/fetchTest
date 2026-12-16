export default defineNuxtPlugin((nuxtApp) => {
  if (!import.meta.dev) {
    return
  }
  console.log(1111)
  window.addEventListener('pageshow', (event) => {
    console.info('[Page Show]', {
      restoredFromBFCache: event.persisted,

      isHydrating: nuxtApp.isHydrating,
    })

    if (event.persisted) {
      console.info(
        '[BFCache] 恢复了原有 Nuxt App',
      )
    }
  })
})