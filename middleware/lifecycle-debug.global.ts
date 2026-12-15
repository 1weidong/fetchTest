export default defineNuxtRouteMiddleware((to) => {
  if (!import.meta.dev) {
    return
  }

  if (to.path !== '/debug/hydration') {
    return
  }

  const nuxtApp = useNuxtApp()

  console.info('[Route Middleware]', {
    environment: import.meta.server
      ? 'SERVER'
      : 'CLIENT',

    path: to.path,

    isHydrating: nuxtApp.isHydrating,
  })
})