import { z } from 'zod'

import { mockProducts } from '../../../utils/mock-products'

export default defineEventHandler((event) => {
  const id = z.coerce.number()
    .int()
    .positive()
    .safeParse(getRouterParam(event, 'id'))

  if (!id.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid product ID',
    })
  }

  const product = mockProducts.find(
    item => item.id === id.data,
  )

  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Product not found',
    })
  }

  return {
    success: true as const,
    productId: product.id,
    message: `${product.name} interest registered`,
  }
})