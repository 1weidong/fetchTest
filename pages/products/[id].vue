<script setup lang="ts">
import type { Product } from '~/types/product'

const route = useRoute()

const productId = computed(() => {
    const id = route.params.id
    return Array.isArray(id) ? id[0] : id
})

const {
  data: product,
  status,
  error,
  refresh
} = useApiFetch<Product>(`/api/products/${toValue(productId)}`)

useSeoMeta({
    title: product.value?.name ?? '商品详情',
    description: product.value?.description ?? '',
})
</script>

<template>
  <div class="p-6">
    <p v-if="status === 'pending'">
      正在获取商品...
    </p>

    <div v-else-if="error">
      <p>商品获取失败：{{ error.message }}</p>
      <button @click="refresh()">
        重试
      </button>
    </div>

    <div v-else-if="product">
      <h1 class="text-2xl font-bold">
        {{ product.name }}
      </h1>

      <p class="mt-4">
        ¥{{ product.price }}
      </p>

      <p>{{ product.description }}</p>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
