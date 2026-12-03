import { getRouterParam, setResponseHeader } from 'h3'
import { getCachedProductDetail } from '../../utils/product-cache'

export default defineEventHandler(async (event) => {
    const rawId = getRouterParam(event, 'id')

    if (!rawId || !/^[1-9]\d*$/.test(rawId)) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid product ID'
        })
    }

    const id = Number(rawId)
    if (!Number.isInteger(id)) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid product ID'
        })
    }

    if (import.meta.dev) {
        const keys = await useStorage('cache').getKeys()

        console.info('[Cache Lab] Cache keys:', keys)

        const entry = await useStorage('cache').getItem(
            'catalog:productDetailV1:1.json',
        )

        console.info('[Cache Lab] Cache entry:', entry)
    }

    setResponseHeader(event, 'Cache-Control', 'no-store')

    return await getCachedProductDetail(event, id)
})