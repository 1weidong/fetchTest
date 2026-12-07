import { readonly } from 'vue'

import {
    CurrencySchema,
    type Currency,
} from '~/services/pricing/pricing.schema'

export function useCurrency() {
    const cookie = useCookie('currency', {
        default: () => 'USD',
        path: '/',
        sameSite: 'lax',
        maxAge: 365 * 24 * 60 * 60
    })

    const currency = useState<Currency>(
        'preferences:currency',

        () => {
            const result = CurrencySchema.safeParse(cookie.value)

            return result.success ? result.data : 'USD'
        }
    )

    function setCurrency(val: Currency) {
        const next = CurrencySchema.parse(val)

        currency.value = next
        cookie.value = next
    }

    return {
        currency: readonly(currency),
        setCurrency
    }
}