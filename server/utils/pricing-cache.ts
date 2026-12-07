import type { H3Event } from 'h3'

import type {
  Currency,
  ProductPrice,
} from '~/services/pricing/pricing.schema'

// 实验价格表，并非实际汇率换算
const mockPrices: Partial<
  Record<number, Record<Currency, number>>
> = {
  1: {
    USD: 1900,
    CNY: 13900,
    EUR: 1800,
  },

  2: {
    USD: 2900,
    CNY: 20900,
    EUR: 2700,
  },

  3: {
    USD: 3900,
    CNY: 27900,
    EUR: 3600,
  },
}

export const getCachedProductPrice = 
    defineCachedFunction(
        async (
            _event: H3Event,
            productId: number,
            currency: Currency
        ): Promise<ProductPrice> => {
            const prices = mockPrices[productId]

            if (!prices) {
                throw createError({
                    statusCode: 404,
                    statusMessage: 'Product not found'
                })
            }

            if (import.meta.dev) {
                console.info('[Pricing Cache] 查询原始价格', {
                    productId,
                    currency,
                })
            }

            return {
                productId,
                currency,
                amountMinor: prices[currency],
            }
        },

        {
            group: 'pricing',
            name: 'publicProductPriceV1',

            maxAge: 30,
            swr: false,

            getKey: (_event, productId, currency) => 
                `${productId}_${currency}`,
        }
    )