import { pricingEndpoints } from
  '~/services/endpoints/pricing'

import {
  ProductPriceSchema,
  type Currency,
  type ProductPrice,
} from '~/services/pricing/pricing.schema'

export function useProductPrice(
    productId: number,
    currency: Currency
) {
    const key =
    `products:price:${productId}:${currency}`

    return useApiFetch<ProductPrice>(
        pricingEndpoints.target,

        pricingEndpoints.productPrice(productId),

        {
            key,
            query: {
                currency
            },
            cache: 'no-store',

            dedupe: 'cancel',

            transform(response) {
                const price = ProductPriceSchema.parse(response)

                if (
                    price.productId !== productId
                    || price.currency !== currency
                ) {
                    throw new Error(
                        'Product price response mismatch'
                    )
                }

                return price
            }
        }
    )
}