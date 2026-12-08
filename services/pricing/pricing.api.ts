import type { ApiHttpClient } from
  '~/types/api-client'

import { pricingEndpoints } from
  '~/services/endpoints/pricing'

import {
  ProductPriceSchema,
  type ProductPrice,
  type Currency,
} from './pricing.schema'

export function createPricingApi(
  http: ApiHttpClient,
) {
  return {
    async getProductPrice(
      productId: number,
      currency: Currency,
      signal?: AbortSignal,
    ): Promise<ProductPrice> {
      const response = await http<unknown>(
        pricingEndpoints.productPrice(productId),
        {
          query: {
            currency,
          },

          signal,
          cache: 'no-store',
        },
      )

      const price =
        ProductPriceSchema.parse(response)

      if (
        price.productId !== productId
        || price.currency !== currency
      ) {
        throw new Error(
          'Product price response mismatch',
        )
      }

      return price
    },
  }
}