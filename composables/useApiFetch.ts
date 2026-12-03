import type { NuxtError, UseFetchOptions } from 'nuxt/app'
import type { AvailableRouterMethod } from 'nitropack/types'
import type { MaybeRefOrGetter } from 'vue'
import { toValue, computed } from 'vue'
import type { ApiTarget } from '~/types/api'
import { createApiDataKey } from '~/utils/api-data-key'

type ApiFetchOptions<T> = Omit<
  UseFetchOptions<T>,
  | '$fetch'
  | 'baseURL'
  | 'credentials'
  | 'redirect'
  | 'key'
> & {
  key: MaybeRefOrGetter<string>
}

export function useApiFetch<T>(
  target: ApiTarget,
  url: MaybeRefOrGetter<string>,
  options: ApiFetchOptions<T>,
) {
  const client = useApiClient(target)

  const { key, ...fetchOptions } = options

  const scopedKey = computed(() =>
    createApiDataKey(target, toValue(key)),
  )

  // 外部 API 的响应由调用者指定，避免 Nuxt 对 void 响应的条件类型影响泛型推导。
  return useFetch<
    T,
    NuxtError<unknown>,
    string,
    AvailableRouterMethod<string> | Uppercase<AvailableRouterMethod<string>>,
    T
  >(url, {
    ...fetchOptions,
    key: scopedKey,
    $fetch: client,
  })
}
