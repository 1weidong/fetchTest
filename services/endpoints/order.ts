import type { ApiTarget } from '~/types/api'

export const orderEndpoints = {
  target: 'main',

  list: '/orders',

  detail: (id: string) =>
    `/orders/${encodeURIComponent(id)}`,

  create: '/orders',

  cancel: (id: string) =>
    `/orders/${encodeURIComponent(id)}/cancel`,
} as const satisfies {
  target: ApiTarget
  list: string
  detail: (id: string) => string
  create: string
  cancel: (id: string) => string
}