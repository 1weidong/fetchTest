export default defineNuxtRouteMiddleware((to, from) => {
    const environment = import.meta.server ? 'server' : 'client'

    console.log('[Route Middleware]', {
        environment,
        from: from.path,
        to: to.path,
    })

})