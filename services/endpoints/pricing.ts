import type { ApiTarget } from '~/types/api'

export const pricingEndpoints = {
  target: 'pricing',

  quote: '/quote',

  history: (sku: string) =>
    `/prices/${encodeURIComponent(sku)}/history`,
} as const satisfies {
  target: ApiTarget
  quote: string
  history: (sku: string) => string
}