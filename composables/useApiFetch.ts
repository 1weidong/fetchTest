import type { UseFetchOptions } from 'nuxt/app'
import type { MaybeRefOrGetter } from 'vue'
import { toValue, computed } from 'vue'
import type { ApiTarget } from '~/types/api'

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

  const asyncKey = computed(
    () => `api:${target}:${toValue(key)}`,
  )

  return useFetch<T>(url, {
    ...fetchOptions,
    key: asyncKey,
    $fetch: client,
  })
}