import { productEndpoints } from
  '~/services/endpoints/product'

import { createApiDataKey } from
  '~/utils/api-data-key'

import type {
  ProductListFilters,
} from '~/types/product'

// 业务级 Key
export const productQueryKeys = {
  detail: (id: number | string) =>
    `products:detail:${encodeURIComponent(id)}`,

  list: (filters: ProductListFilters) =>
    [
      'products',
      'list',
      filters.page,
      filters.pageSize,
      filters.sort,
      encodeURIComponent(filters.q),
    ].join(':'),
}

// Nuxt 最终使用的完整 Key
export const productDataKeys = {
  detail: (id: number | string) =>
    createApiDataKey(
      productEndpoints.target,
      productQueryKeys.detail(id),
    ),

  list: (filters: ProductListFilters) =>
    createApiDataKey(
      productEndpoints.target,
      productQueryKeys.list(filters),
    ),
}