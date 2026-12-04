import { z } from 'zod'
import { mockProducts } from '../../utils/mock-products'
import type { ProductListResponse } from '~/types/product'

const QuerySchema = z.object({
  page: z.coerce.number().int().positive(),
  pageSize: z.coerce.number().int().min(1).max(100),
  q: z.string().max(100),
  sort: z.enum([
    'default',
    'price-asc',
    'price-desc'
  ])
})

export default defineCachedEventHandler(
  (event): ProductListResponse => {

    if (import.meta.dev) {
      console.info('[Cache Lab] 商品列表 Handler 执行')
    }

    const query = getQuery(event)

    const parsed = QuerySchema.safeParse({
      page: query.page ?? 1,
      pageSize: query.pageSize ?? 10,
      q: query.q ?? '',
      sort: query.sort ?? 'default'
    })

    if (!parsed.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid product filters'
      })
    }

    const { page, pageSize, q, sort } = parsed.data

    let products = mockProducts.filter(product => 
      product.name.toLowerCase().includes(
        q.trim().toLowerCase()
      )
    )

    if (sort === 'price-asc') {
      products = [...products].sort(
        (a, b) => a.price - b.price
      )
    }

    if (sort === 'price-desc') {
      products = [...products].sort(
        (a, b) => b.price - a.price,
      )
    }

    const start = (page - 1) * pageSize

    return {
        list: products.slice(start, start + pageSize),
        total: products.length,
        page,
        pageSize
    }
  },
  {
    group: 'catalog',
    name: 'productListResponseV1',

    maxAge: 60,
    swr: true,

    varies: [],

  //   shouldBypassCache: event => {
  //     return import.meta.dev
  //       && getHeader(event, 'x-debug-bypass') === '1'
  //   }
  }
)