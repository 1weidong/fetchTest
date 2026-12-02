import { createProductApi } from '~/services/product/product.api'
import { productEndpoints } from '~/services/endpoints/product'
import { useCartStore } from '~/stores/cart'

export function useCartActions() {
    const cartStore = useCartStore()

    const productApi = createProductApi(
        useApiClient(productEndpoints.target)
    )

    const pendingIds = ref<number[]>([])
    const error = shallowRef<Error | null>(null)

    function isAdding(pendingId: number) {
        return pendingIds.value.includes(pendingId)
    }

    async function addToCart(productId: number) {
        // 同一商品的重复点击直接忽略
        if (isAdding(productId)) {
            return false
        }

        pendingIds.value.push(productId)
        error.value = null

        try {
            const product = await productApi.getDetail(productId)

            const existingQuantity = cartStore.items.find(
                item => item.productId === productId
            )?.quantity ?? 0

            if (existingQuantity >= product.stock) {
                throw Error('商品库存不足')
            }

            cartStore.addItem(productId, 1)
            return true
        } catch (cause) {
            error.value = cause instanceof Error
                ? cause
                : new Error('添加购物车失败')
            
            return false
        } finally {
            pendingIds.value = pendingIds.value.filter(
                id => id !== productId
            )
        }
    }

    return {
        pendingIds: readonly(pendingIds),
        error: readonly(error),
        isAdding,
        addToCart,
    }
}