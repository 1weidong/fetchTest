import type { ApiHttpClient } from '~/types/api-client'
import { productEndpoints } from '~/services/endpoints/product'

import {
  ProductSchema,
  ProductListSchema,
  ProductListParamsSchema,
  ProductInterestSchema,
  ProductInterestResponseSchema,
} from './product.schema'

import type {
  Product,
  ProductListResponse,
  ProductListParams,
  ProductInterestResponse,
} from '~/types/product'

export function createProductApi(http: ApiHttpClient) {
  const endpoint = productEndpoints

  return {
    // GET：商品列表
    async getList(
      params: ProductListParams,
      signal?: AbortSignal,
    ): Promise<ProductListResponse> {
      const query = ProductListParamsSchema.parse(params)

      const response = await http<unknown>(
        endpoint.list,
        {
          method: 'GET',
          query,
          signal,
        },
      )

      return ProductListSchema.parse(response)
    },

    // GET：商品详情
    async getDetail(
      id: number,
      signal?: AbortSignal,
    ): Promise<Product> {
      const validId = ProductInterestSchema
        .shape.productId.parse(id)

      const response = await http<unknown>(
        endpoint.detail(validId),
        {
          method: 'GET',
          signal,
        },
      )

      return ProductSchema.parse(response)
    },

    // POST：登记商品关注
    async registerInterest(
      id: number,
    ): Promise<ProductInterestResponse> {
      const params = ProductInterestSchema.parse({
        productId: id,
      })

      const response = await http<unknown>(
        endpoint.interest(params.productId),
        {
          method: 'POST',
        },
      )

      return ProductInterestResponseSchema.parse(
        response,
      )
    },
  }
}
