import { useCartStore } from '~/stores/cart'
import { GUEST_CART_KEY } from '~/utils/cart-draft'

export function useClearPrivateState() {
  const cartStore = useCartStore()

  function clearPrivateClientState() {
    // 清理购物车
    cartStore.clearCart()

    // 清理用户专属异步数据
    clearNuxtData((key) =>
      isPrivateDataKey(key)
        || key.startsWith('api:main:orders:')
        || key.startsWith('api:main:account:')
        || key.startsWith('orders:')
        || key.startsWith('account:')
        || key.startsWith('user:'),
    )

    // 清理游客购物车快照
    if (import.meta.client) {
      try {
        localStorage.removeItem(GUEST_CART_KEY)
      } catch {
        // 存储不可用时仍然清理内存数据
      }
    }
  }

  return { clearPrivateClientState }
}