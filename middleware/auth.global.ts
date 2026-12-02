import { createAuthApi } from '~/services/auth/auth.api'
import { authEndpoints } from '~/services/endpoints/auth'
import { useUserStore } from '~/stores/user'

export default defineNuxtRouteMiddleware(async (to) => {
  const requiresAuth =
    to.path === '/account'
    || to.path.startsWith('/account/')

  if (!requiresAuth) {
    return
  }

  const userStore = useUserStore(usePinia())

  // 路由中间件可能早于 app.vue 的 setup 执行
  // 所以不能假设 app.vue 已经初始化用户
  if (!userStore.isInitialized || userStore.status === 'error') {
    const authApi = createAuthApi(
      useApiClient(authEndpoints.target),
    )

    await userStore.initialize(authApi)
  }

  if (userStore.status === 'error') {
    return abortNavigation(
      createError({
        statusCode: 503,
        statusMessage: 'Unable to verify session',
      }),
    )
  }

  if (!userStore.isLoggedIn) {
    return navigateTo({
      path: '/login',
      query: {
        redirect: to.fullPath,
      },
    })
  }
})