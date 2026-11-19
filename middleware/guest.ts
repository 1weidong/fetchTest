export default defineNuxtRouteMiddleware(() => {
    const token = useCookie<string | null>('demo-token')

    if (token.value) {
        return navigateTo('/account', {
            replace: true,
        })
    }
})