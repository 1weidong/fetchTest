import { createAuthApi } from
  '~/services/auth/auth.api'

import { CurrentUserSchema } from
  '~/services/auth/auth.schema'

import { authEndpoints } from
  '~/services/endpoints/auth'

import { createPrivateDataKey } from
  '~/utils/private-data-key'

export function useAccountProfile() {
  const userStore = useUserStore()

  const scope = usePrivateDataScope()

  const authApi = createAuthApi(
    useApiClient(authEndpoints.target),
  )

  // 保存本次查询所属的会话及用户身份
  const epoch = scope.epoch.value

  const ownerId = userStore.user?.id

  const key = createPrivateDataKey(
    authEndpoints.target,
    epoch,
    'account:profile',
  )

  scope.register(key)

  function canRead() {
    return (
      scope.isCurrent(epoch)
      && userStore.isLoggedIn
      && ownerId != null
      && userStore.user?.id === ownerId
    )
  }

  return useAsyncData(
    key,

    async (_nuxtApp, { signal }) => {
      // 请求前检查
      if (!canRead()) {
        throw new DOMException(
          'Session changed',
          'AbortError',
        )
      }

      const profile = await authApi.getCurrentUser(
        signal,
      )

      // 请求返回后再次检查
      if (
        !canRead()
        || profile.id !== ownerId
      ) {
        throw new DOMException(
          'Session changed',
          'AbortError',
        )
      }

      return profile
    },

    {
      dedupe: 'cancel',

      getCachedData(key, nuxtApp) {
        // 私有查询仅复用合法的 SSR Payload
        if (
          !nuxtApp.isHydrating
          || !canRead()
        ) {
          return undefined
        }

        const result = CurrentUserSchema.safeParse(
          nuxtApp.payload.data[key],
        )

        if (
          !result.success
          || result.data.id !== ownerId
        ) {
          return undefined
        }

        return result.data
      },
    },
  )
}