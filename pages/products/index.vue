<script setup lang="ts">
import { useProductList } from '~/composables/queries/useProductList'

const page = ref(1)
const pageSize = 2

const { data, status, error, refresh } = await useProductList(page, pageSize)

const products = computed(() => data.value?.list ?? [])

const totalPages = computed(() =>
  Math.ceil((data.value?.total ?? 0) / pageSize),
)

function previousPage() {
  if (page.value > 1) {
    page.value--
  }
}

function nextPage() {
  if (page.value < totalPages.value) {
    page.value++
  }
}
</script>

<template>
  <main class="mx-auto max-w-4xl p-6">
    <h1 class="mb-6 text-2xl font-bold">商品列表</h1>

    <p v-if="status === 'pending'">加载中...</p>

    <div v-else-if="error">
      <p class="text-red-600">
        {{ error.message }}
      </p>

      <button @click="refresh()">重试</button>
    </div>

    <template v-else>
      <div class="grid gap-4">
        <NuxtLink
          v-for="product in products"
          :key="product.id"
          :to="`/products/${product.id}`"
          class="rounded border p-4"
        >
          <h2 class="font-semibold">
            {{ product.name }}
          </h2>

          <p>¥{{ product.price }}</p>
          <p>库存：{{ product.stock }}</p>
        </NuxtLink>
      </div>

      <div class="mt-6 flex items-center gap-4">
        <button :disabled="page <= 1" @click="previousPage">上一页</button>

        <span> 第 {{ page }} / {{ totalPages }} 页 </span>

        <button :disabled="page >= totalPages" @click="nextPage">下一页</button>

        <button @click="refresh()">刷新</button>
      </div>
    </template>
  </main>
</template>

<style scoped lang="scss"></style>
