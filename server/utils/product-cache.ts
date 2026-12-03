import type { H3Event } from 'h3'
import { mockProducts } from './mock-products'

export const getCachedProductDetail = defineCachedFunction(
    async (_event: H3Event, id: number) => {
        if (import.meta.dev) {
            console.info(`[Cache Lab] 查询原始商品数据: ${id}`)
            // 模拟真实数据库或上游 API 的耗时
            await new Promise<void>(resolve => setTimeout(resolve, 500))
        }

        const product = mockProducts.find(
            item => item.id === id,
        )

        if (!product) {
            throw createError({
                statusCode: 404,
                statusMessage: 'Product not found',
            })
        }

        return product
    },
    {
        group: 'catalog',
        name: 'productDetailV1',

        maxAge: 60,
        swr: false,
        getKey: (_event, id) => String(id),
    }
)

export async function invalidateProductDetail(
  id: number,
): Promise<void> {
  await useStorage('cache').removeItem(
    `catalog:productDetailV1:${id}.json`,
  )
}