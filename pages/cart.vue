<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCartStore } from '~/stores/cart'

const cartStore = useCartStore()

const {
  items,
  itemCount,
  uniqueProductCount,
  isEmpty,
} = storeToRefs(cartStore)

const {
  setQuantity,
  removeItem,
  clearCart,
} = cartStore

function increaseQuantity(
  productId: number,
  currentQuantity: number,
) {
  try {
    setQuantity(productId, currentQuantity + 1)
  } catch {
    // 超过数量上限时维持原值
  }
}

function decreaseQuantity(
  productId: number,
  currentQuantity: number,
) {
  setQuantity(productId, currentQuantity - 1)
}
</script>

<template>
  <main class="mx-auto max-w-4xl p-6">
    <h1 class="mb-6 text-2xl font-bold">
      我的购物车
    </h1>

    <p>
      商品种类：{{ uniqueProductCount }}
    </p>

    <p>
      商品总数量：{{ itemCount }}
    </p>

    <div v-if="isEmpty" class="my-6">
      <p>购物车还是空的</p>
      <NuxtLink to="/products">
        去选择商品
      </NuxtLink>
    </div>

    <template v-else>
      <div
        v-for="item in items"
        :key="item.productId"
        class="my-4 rounded border p-4"
      >
        <NuxtLink
          :to="`/products/${item.productId}`"
        >
          商品 #{{ item.productId }}
        </NuxtLink>

        <div class="mt-3 flex items-center gap-3">
          <button
            type="button"
            @click="decreaseQuantity(
              item.productId,
              item.quantity,
            )"
          >
            -
          </button>

          <span>{{ item.quantity }}</span>

          <button
            type="button"
            :disabled="item.quantity >= 99"
            @click="increaseQuantity(
              item.productId,
              item.quantity,
            )"
          >
            +
          </button>

          <button
            type="button"
            @click="removeItem(item.productId)"
          >
            移除
          </button>
        </div>
      </div>

      <button
        type="button"
        class="mt-4 rounded border px-4 py-2"
        @click="clearCart"
      >
        清空购物车
      </button>
    </template>
  </main>
</template>