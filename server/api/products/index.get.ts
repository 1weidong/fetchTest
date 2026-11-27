import type { ProductListResponse } from '~/types/product'
import { mockProducts } from '../../utils/mock-products'

export default defineEventHandler((event): ProductListResponse => {
    const query = getQuery(event)

    const page = Math.max(1, parseInt(query.page as string) ?? 1)

    const pageSize = Math.max(1, parseInt(query.pageSize as string) ?? 10)

    if (
      !Number.isInteger(page)
      || page < 1
      || !Number.isInteger(pageSize)
      || pageSize < 1
      || pageSize > 100
    ) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid pagination parameters',
      })
    }

    const start = (page - 1) * pageSize

    return {
        list: mockProducts.slice(start, start + pageSize),
        total: mockProducts.length,
        page,
        pageSize
    }
})