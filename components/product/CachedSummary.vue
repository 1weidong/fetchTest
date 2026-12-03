<script setup lang="ts">
import type { Product } from '~/types/product'

import { productDataKeys } from
  '~/services/product/product.keys'

const props = defineProps<{
  productId: number | string
}>()

const { data: product } = useNuxtData<Product>(
  productDataKeys.detail(props.productId),
)
</script>

<template>
  <div v-if="product" class="rounded border p-4">
    <p>{{ product.name }}</p>
    <p>¥{{ product.price }}</p>
  </div>

  <p v-else>
    暂无可复用商品数据
  </p>
</template>