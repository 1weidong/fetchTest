import { endpoints } from '~/services/endpoints'

export default defineEventHandler(() => {
  if (!import.meta.dev) {
    throw createError({
      statusCode: 404,
    })
  }

  return {
    product: {
      target: endpoints.product.target,
      list: endpoints.product.list,
      detail: endpoints.product.detail(1),
    },

    order: {
      target: endpoints.order.target,
      list: endpoints.order.list,
    },

    pricing: {
      target: endpoints.pricing.target,
      quote: endpoints.pricing.quote,
    },
  }
})