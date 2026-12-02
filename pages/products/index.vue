<script setup lang="ts">
import { useProductList } from '~/composables/queries/useProductList'
import { useCartActions } from '~/composables/mutations/useCartActions'
import type { ProductListFilters, ProductSort } from '~/types/product'

import { useProductPreferencesStore } from
  '~/stores/productPreferences'

const route = useRoute()

const pageSize = 2

// 从 URL Query 读取单个字符串
function queryString(
  value: unknown
): string | undefined {
  return typeof value === 'string'
    ? value
    : undefined
}

// 将 URL 页码转换为合法整数
function parsePage(value: unknown): number {
  const raw = queryString(value)

  if (!raw || !/^[1-9]\d*$/.test(raw)) {
    return 1
  }

  const page = Number(raw)

  return Number.isSafeInteger(page) ? page : 1
}

// 将 URL 排序转换为允许的枚举
function parseSort(value: unknown): ProductSort {
  const sort = queryString(value)

  if (
    sort === 'price-asc'
    || sort === 'price-desc'
  ) {
    return sort
  }

  return 'default'
}


// URL 是筛选条件的唯一来源
const filters = computed<ProductListFilters>(() => ({
  page: parsePage(route.query.page),
  pageSize,
  q: (queryString(route.query.q) ?? '').slice(0, 100),
  sort: parseSort(route.query.sort),
}))

// 输入框草稿是组件本地状态
const searchDraft = ref(filters.value.q)


watch(
  () => filters.value.q,
  value => {
    searchDraft.value = value
  },
)
// 远程商品数据由 useFetch 管理
const {
  data,
  status,
  error,
  refresh,
} = await useProductList(filters)

// 商品展示偏好由 Pinia 管理
const preferencesStore = useProductPreferencesStore()

const { isGridView } =
  storeToRefs(preferencesStore)

const products = computed(() => data.value?.list ?? [])

const totalPages = computed(() =>
  Math.ceil((data.value?.total ?? 0) / pageSize),
)

// 所有查询条件变更统一走路由
async function updateQuery(
  changes: Record<string, string | undefined>
) {
  await navigateTo({
    path: route.path,
    query: {
      ...route.query,
      ...changes
    }
  })
}

async function changePage(page: number) {
  if (
    page < 1
    || page > totalPages.value
    || page === filters.value.page
  ) {
    return
  }

  await updateQuery({
    page: String(page)
  })
}

async function submitSearch() {
  await updateQuery({
    q: searchDraft.value.trim() || undefined,
    page: undefined
  })
}

async function changeSort(sort: ProductSort) {
  await updateQuery({
    sort: sort === 'default' ? undefined : sort,
    page: undefined
  })
}

// 添加购物车操作
const {
  addToCart,
  isAdding,
  error: cartError,
} = useCartActions()

const cartMessage = ref('')

async function handleAddToCart(productId: number) {
  cartMessage.value = ''

  const success = await addToCart(productId)

  if (success) {
    cartMessage.value = '已加入购物车'
  }
}
</script>

<template>
  <main class="mx-auto max-w-4xl p-6">
    <h1 class="mb-6 text-2xl font-bold">
      商品列表
    </h1>

    <!-- 搜索：草稿提交后才更新 URL -->
    <form
      class="mb-4 flex gap-2"
      @submit.prevent="submitSearch"
    >
      <input
        v-model="searchDraft"
        type="search"
        maxlength="100"
        placeholder="搜索商品"
        class="rounded border px-3 py-2"
      >

      <button type="submit">
        搜索
      </button>
    </form>

    <!-- 排序：修改 URL Query -->
    <div class="mb-4 flex flex-wrap gap-2">
      <button
        :aria-pressed="filters.sort === 'default'"
        @click="changeSort('default')"
      >
        默认
      </button>

      <button
        :aria-pressed="filters.sort === 'price-asc'"
        @click="changeSort('price-asc')"
      >
        价格升序
      </button>

      <button
        :aria-pressed="filters.sort === 'price-desc'"
        @click="changeSort('price-desc')"
      >
        价格降序
      </button>
    </div>

    <!-- 展示偏好：Pinia -->
    <ProductViewModeSwitch />

    <p v-if="status === 'pending'" class="my-4">
      正在加载...
    </p>

    <div v-else-if="error" class="my-4">
      <p class="text-red-600">
        商品获取失败
      </p>

      <button @click="refresh()">
        重试
      </button>
    </div>

    <template v-else>
      <div
        v-if="products.length > 0"
        class="mt-4 gap-4"
        :class="
          isGridView
            ? 'grid grid-cols-1 sm:grid-cols-2'
            : 'flex flex-col'
        "
      >
        <div
          v-for="product in products"
          :key="product.id"
          class="rounded border p-4"
        >
          <NuxtLink
            :to="`/products/${product.id}`"
            class="font-semibold"
          >
            {{ product.name }}
          </NuxtLink>

          <p>¥{{ product.price }}</p>

          <p>库存：{{ product.stock }}</p>

          <button
            type="button"
            class="mt-3 rounded border px-3 py-2"
            :disabled="isAdding(product.id)"
            @click="handleAddToCart(product.id)"
          >
            {{
              isAdding(product.id)
                ? '添加中...'
                : '加入购物车'
            }}
          </button>
        </div>

        <p v-if="cartMessage">
          {{ cartMessage }}
        </p>

        <p v-if="cartError" role="alert">
          {{ cartError.message }}
        </p>
      </div>

      <p v-else class="my-4">
        没有找到符合条件的商品
      </p>

      <div class="mt-6 flex items-center gap-4">
        <button
          :disabled="filters.page <= 1"
          @click="changePage(filters.page - 1)"
        >
          上一页
        </button>

        <span>
          第 {{ filters.page }} /
          {{ totalPages }} 页
        </span>

        <button
          :disabled="filters.page >= totalPages"
          @click="changePage(filters.page + 1)"
        >
          下一页
        </button>
      </div>
    </template>
  </main>
</template>
