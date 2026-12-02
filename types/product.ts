import type { z } from 'zod'

import type {
  ProductSchema,
  ProductListSchema,
  ProductListParamsSchema,
  ProductInterestSchema,
  ProductInterestResponseSchema,
} from '~/services/product/product.schema'

export type Product =
  z.infer<typeof ProductSchema>

export type ProductListResponse =
  z.infer<typeof ProductListSchema>

export type ProductListParams =
  z.infer<typeof ProductListParamsSchema>

export type ProductInterest =
  z.infer<typeof ProductInterestSchema>

export type ProductInterestResponse =
  z.infer<typeof ProductInterestResponseSchema>

export type ProductSort = 
  | 'default'
  | 'price-asc'
  | 'price-desc'

export interface ProductListFilters {
  page: number
  pageSize: number
  q: string
  sort: ProductSort
}