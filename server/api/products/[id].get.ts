import { createHash } from 'node:crypto'
import {
    getRequestHeader,
    getRouterParam,
    sendNoContent,
    setResponseHeaders,
} from 'h3'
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

    const product = await getCachedProductDetail(event, id)
    const digest = createHash('sha256')
        .update(JSON.stringify(product))
        .digest('hex')
    const tag = `"${digest}"`

    setResponseHeaders(event, {
        ETag: `W/${tag}`,
        'Cache-Control': 'no-cache',
    })

    const ifNoneMatch = getRequestHeader(event, 'If-None-Match')?.trim()
    const matchesTag = ifNoneMatch
        ?.split(',')
        .some(candidate => candidate.trim().replace(/^W\//, '') === tag)

    if (ifNoneMatch === '*' || matchesTag) {
        return sendNoContent(event, 304)
    }

    return product
})
