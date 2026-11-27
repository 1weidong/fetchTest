import type { MaybeRefOrGetter } from 'vue'
import { endpoints } from '~/services/endpoints'
import type {
  ProductListResponse,
} from '~/types/product'

export function useDebugProducts(
  page: MaybeRefOrGetter<number>,
  pageSize = 2,
) {
  const endpoint = endpoints.product

  const query = computed(() => ({
    page: toValue(page),
    pageSize,
  }))

  const key = computed(
    () => `products:list:${query.value.page}:${pageSize}`,
  )

  return useApiFetch<ProductListResponse>(
    endpoint.target,
    endpoint.list,
    {
      key,
      query,
      dedupe: 'cancel',
    },
  )
}