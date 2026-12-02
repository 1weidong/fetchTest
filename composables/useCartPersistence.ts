import { useCartStore } from '~/stores/cart'
import type { useUserStore } from '~/stores/user'

import {
  GUEST_CART_KEY,
  parseCartDraft,
} from '~/utils/cart-draft'

type UserStore = ReturnType<typeof useUserStore>

export function useCartPersistence(userStore: UserStore) {
    const cartStore = useCartStore()

    const restored = ref(false)

    // 只在客户端完成挂载后恢复
    onMounted(() => {
        try {
            if (userStore.status === 'guest') {
                const raw = localStorage.getItem(
                    GUEST_CART_KEY,
                )

                const draft = parseCartDraft(raw)

                if (draft) {
                    cartStore.restoreDraft(draft.items)
                } else if (raw !== null) {
                    localStorage.removeItem(GUEST_CART_KEY)
                }
            }

            // 已登录用户不使用游客购物车快照
            if (userStore.status === 'authenticated') {
                localStorage.removeItem(GUEST_CART_KEY)
            }
        } catch {
            // 浏览器可能禁用本地存储
            // 不影响内存中的购物车功能
        } finally {
            restored.value = true
        }
    })

    // 购物车修改后写入本地存储
    watch(
        () => cartStore.items,
        (items) => {
            if (
                !restored.value
                || userStore.status !== 'guest'
            ) {
                return
            }

            try {
                localStorage.setItem(
                    GUEST_CART_KEY,
                    JSON.stringify({
                        savedAt: Date.now(),
                        items,
                    }),
                )
            } catch {
                // 存储容量不足或访问受限时
                // 保留内存状态，不中断用户操作
            }
        },
        { deep: true },
    )
}