import { mockProducts } from '../../utils/mock-products'

export default defineEventHandler((event) => {

    if (import.meta.dev) {
        console.info('[ssr lab] product detail api executed')
    }

    const id = Number(getRouterParam(event, 'id'))
    if (!Number.isInteger(id) || id <= 0) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid product ID'
        })
    }

    const product = mockProducts.find((p) => p.id === id)

    if (!product) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Product not found'
        })
    }

    return product
})