import { productEndpoints } from './product'
import { orderEndpoints } from './order'
import { pricingEndpoints } from './pricing'

export const endpoints = {
  product: productEndpoints,
  order: orderEndpoints,
  pricing: pricingEndpoints,
} as const