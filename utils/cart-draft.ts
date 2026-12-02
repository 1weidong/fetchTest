import { z } from 'zod'
import { CART_MAX_QUANTITY } from '~/types/cart'

export const GUEST_CART_KEY = 'guest-cart:v1'

const MAX_TIME = 50
const MAX_AGE = 1000 * 60 * 60 * 24 * 7

const CartDraftSchema = z.object({
    savedAt: z.number().int().nonnegative(),

    items: z.array(
        z.object({
            productId: z.number().int().positive(),
            quantity: z.number()
                .int()
                .min(1)
                .max(CART_MAX_QUANTITY)
        })
    ).max(MAX_TIME)
})

export type CartDraft = 
    z.infer<typeof CartDraftSchema>

export function parseCartDraft(
    raw: string | null
): CartDraft | null {
    if (!raw) return null

    try {
        const parsed = CartDraftSchema.safeParse(
            JSON.parse(raw)
        )

        if (!parsed.success) return null

        const draft = parsed.data
        const now = Date.now()

        if (
            draft.savedAt > now
            || now - draft.savedAt > MAX_AGE
        ) {
            return null
        }

        const ids = draft.items.map(
            item => item.productId,
        )

        // 不允许出现重复商品
        if (new Set(ids).size !== ids.length) {
            return null
        }

        return draft
    } catch {
        return null
    }
}