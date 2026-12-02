import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItem } from '~/types/cart'
import { CART_MAX_QUANTITY } from '~/types/cart'

export const useCartStore = defineStore('cart', () => {
    // State
    const items = ref<CartItem[]>([])

    // Getters
    const itemCount = computed(() =>
        items.value.reduce(
        (total, item) => total + item.quantity,
        0,
        ),
    )

    const uniqueProductCount = computed(
        () => items.value.length,
    )

    const isEmpty = computed(
        () => items.value.length === 0,
    )

    // Actions
    function addItem(productId: number, quantity = 1) {
        validateProductId(productId)
        validateQuantity(quantity)

        const existing = items.value.find(
            item => item.productId === productId
        )

        if (existing) {
            if (
                existing.quantity + quantity
                > CART_MAX_QUANTITY
            ) {
                throw new Error('商品数量超过上限')
            }

            existing.quantity += quantity
            return
        }

        items.value.push({
            productId,
            quantity
        })
    }

    function setQuantity(
        productId: number,
        quantity: number
    ) {
        validateProductId(productId)

        if (quantity === 0) {
            removeItem(productId)
            return
        }

        validateQuantity(quantity)

        const item = items.value.find(
            item => item.productId === productId,
        )

        if (!item) {
            throw new Error('商品不在购物车中')
        }

        item.quantity = quantity
    }

    function removeItem(productId: number) {
        items.value = items.value.filter(
            item => item.productId !== productId
        )
    }

    function clearCart() {
        items.value = []
    }

    function validateProductId(id: number) {
        if (!Number.isSafeInteger(id) || id <= 0) {
        throw new Error('无效商品 ID')
        }
    }

    function validateQuantity(quantity: number) {
        if (
        !Number.isSafeInteger(quantity)
        || quantity < 1
        || quantity > CART_MAX_QUANTITY
        ) {
        throw new Error('无效商品数量')
        }
    }

    function restoreDraft(snapshot: CartItem[]) {
        const validItems: CartItem[] = []
        const ids = new Set<number>()

        for (const item of snapshot) {
            if (
                !Number.isSafeInteger(item.productId)
                || item.productId <= 0
                || !Number.isSafeInteger(item.quantity)
                || item.quantity < 1
                || item.quantity > CART_MAX_QUANTITY
                || ids.has(item.productId)
            ) {
                continue
            }
            
            ids.add(item.productId)

            validItems.push({
            productId: item.productId,
            quantity: item.quantity,
            })

            if (validItems.length >= 50) break
        }

        items.value = validItems
    }

    return {
        items,
        itemCount,
        uniqueProductCount,
        isEmpty,
        addItem,
        setQuantity,
        removeItem,
        clearCart,
        restoreDraft,
    }
})