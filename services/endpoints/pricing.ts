import type { ApiTarget } from '~/types/api'

export const pricingEndpoints = {
  target: 'pricing',

  quote: '/quote',

  history: (sku: string) =>
    `/prices/${encodeURIComponent(sku)}/history`,

  productPrice: (productId: number) =>
  `/pricing/products/${productId}`,
} as const satisfies {
  target: ApiTarget
  quote: string
  history: (sku: string) => string
  productPrice: (productId: number) => string
}