import { z } from 'zod'

import {
    getRouterParam,
    getQuery,
    setResponseHeader,
} from 'h3'

import { CurrencySchema } from
  '~/services/pricing/pricing.schema'

import { getCachedProductPrice } from
  '../../../utils/pricing-cache'

const RequestSchema = z.object({
    productId: z.coerce
        .number()
        .int()
        .positive()
        .max(Number.MAX_SAFE_INTEGER),

    currency: CurrencySchema,
})

export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'Cache-Control', 'no-store')

    const result = RequestSchema.safeParse({
        productId: getRouterParam(event, 'id'),
        currency: getQuery(event).currency,
    })

    if (!result.success) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid pricing parameters',
        })
    }

    const { productId, currency } = result.data

    const start = performance.now()

    const price = await getCachedProductPrice(
        event,
        productId,
        currency,
    )

    const duration = performance.now() - start

    if (import.meta.dev) {
        setResponseHeader(
            event,
            'Server-Timing',
            `pricing;dur=${duration.toFixed(2)}`,
        )
    }

    return price
})