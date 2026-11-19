export default defineNuxtRouteMiddleware((to) => {
    const token = useCookie<string | null>('demo-token')
    console.log('路由中间件检查token:', token.value)
    if (!token.value) {
        return navigateTo({
            path: '/login',
            query: { redirect: to.fullPath },
        })
    }
})