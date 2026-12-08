import { createAuthApi } from '~/services/auth/auth.api'
import { authEndpoints } from '~/services/endpoints/auth'
import { useUserStore } from '~/stores/user'
import { useCartStore } from '~/stores/cart'

export function useAuthActions() {
  const userStore = useUserStore()
  const cartStore = useCartStore()
  

  const { clearPrivateClientState } = useClearPrivateState()
  const privateScope = usePrivateDataScope()

  const authApi = createAuthApi(
    useApiClient(authEndpoints.target),
  )

  const pending = ref(false)
  const error = shallowRef<Error | null>(null)

  async function login() {
    if (!privateScope.begin()) {
      return
    }

    if (pending.value) return false

    pending.value = true
    error.value = null

    try {
      // 当前旧会话数据开始失效
      userStore.beginSessionTransition()

      // 服务端创建 HttpOnly Cookie
      await authApi.login()

      // 用新 Session 重新验证用户
      await userStore.initialize(authApi, true)

      if (!userStore.isLoggedIn) {
        throw new Error('登录后用户验证失败')
      }

      // 清理原账户及游客草稿
      clearPrivateClientState()

      return true
    } catch (cause) {
      error.value = cause instanceof Error
        ? cause
        : new Error('登录失败')

      // 重新验证后端当前真实 Session 状态
      await userStore.initialize(authApi, true)

      return false
    } finally {
      pending.value = false
      privateScope.finish()
    }
  }

  async function logout() {
    if (!privateScope.begin()) {
      return
    }
    if (pending.value) return false

    pending.value = true
    error.value = null

    try {
      // 先使旧初始化请求失效
      userStore.beginSessionTransition()

      // 再请求服务端注销 Session
      await authApi.logout()

      userStore.clearUser()
      clearPrivateClientState()

      // 清除明确属于当前账户的 AsyncData
      clearNuxtData((key) =>
        key.startsWith('account:')
        || key.startsWith('orders:')
      )
      cartStore.clearCart()

      return true
    } catch (cause) {
      error.value = cause instanceof Error
        ? cause
        : new Error('退出登录失败')

      // 注销结果不确定时，重新查询服务器
      await userStore.initialize(authApi, true)

      return false
    } finally {
      pending.value = false
      privateScope.finish()
    }
  }

  async function refreshCurrentUser() {
    await userStore.initialize(authApi, true)
  }

  return {
    pending: readonly(pending),
    error: readonly(error),
    login,
    logout,
    refreshCurrentUser,
  }
}