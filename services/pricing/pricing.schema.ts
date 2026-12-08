import { z } from 'zod'

export const CurrencySchema = z.enum([
    'USD',
    'CNY',
    'EUR'
])

export type Currency = z.infer<
    typeof CurrencySchema
>

export const ProductPriceSchema = z.object({
    productId: z.number().int().nonnegative(),

    currency: CurrencySchema,

    amountMinor: z.number().int().nonnegative()
})

export type ProductPrice = z.infer<
    typeof ProductPriceSchema
>