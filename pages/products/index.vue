<script setup lang="ts">
import { useProductApi } from '~/services/product'

const productApi = useProductApi()
const page = ref(1)
const pageSize = 2

const {
  data,
  status,
  error,
  refresh,
} = await useAsyncData(
  () => `products-${page.value}-${pageSize}`,
  () => productApi.getList({
    page: page.value,
    pageSize,
  }),
  {
    watch: [page],
    default: () => ({
      list: [],
      total: 0,
      page: 1,
      pageSize,
    }),
  },
)

const products = computed(
  () => data.value?.list ?? [],
)

function nextPage() {
    page.value++
}

function previousPage() {
    if (page.value > 1) {
        page.value--
    }
}

useSeoMeta({
    title: '商品列表'
})
</script>

<template>
  <div class="mx-auto max-w-4xl p-6">
    <h1 class="mb-6 text-2xl font-bold">商品列表</h1>

    <p v-if="status === 'pending' || status === 'idle'">
        加载中...
    </p>

    <div v-if="status === 'error'" class="text-red-600">
        加载失败: {{ error?.message }}

        <button @click="refresh()">
            重试
        </button>
    </div>

    <template v-else>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
            <NuxtLink
                v-for="product in products"
                :key="product.id"
                :to="`/products/${product.id}`"
                class="rounded-lg border p-4"
            >
                <h2 class="font-bold">{{ product.name }}</h2>
                <p>¥{{ product.price }}</p>
                <p class="text-sm text-gray-500">
                    库存：{{ product.stock }}
                </p>
            </NuxtLink>
        </div>
        <div class="mt-6 flex items-center gap-4">
            <button
            :disabled="page <= 1"
            @click="previousPage"
            >
            上一页
            </button>

            <span>第 {{ page }} 页</span>

            <button
            :disabled="page * pageSize >= (data?.total ?? 0)"
            @click="nextPage"
            >
            下一页
            </button>
        </div>
    </template>
  </div>
</template>

<style scoped lang="scss"></style>
