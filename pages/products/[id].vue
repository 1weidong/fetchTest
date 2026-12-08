<script setup lang="ts">
import { useProductActions } from "~/composables/mutations/useProductActions"
import { useProductDetail } from "~/composables/queries/useProductDetail"

const { currency, setCurrency } = useCurrency()

const route = useRoute()

const productId = computed(() => {
  const rawId = route.params.id

  const id = Number(rawId)

  if (typeof rawId !== "string" || !Number.isSafeInteger(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid product ID",
    })
  }

  return id
})

if (import.meta.dev) {
  const environment = import.meta.server
    ? 'SSR'
    : 'CLIENT'

  console.info(
    `[SSR Lab] Product page setup: ${environment}`,
  )

  onMounted(() => {
    console.info('[SSR Lab] Product page mounted')
  })
}

// GET：使用 useApiFetch
const {
  data: product,
  status,
  error,
  refresh,
} = await useProductDetail(productId)

const { submitting, error: actionError, registerInterest } = useProductActions()

const submitMessage = ref("")

async function handleInterest() {
  submitMessage.value = ""

  try {
    const result = await registerInterest(productId.value)

    if (result) {
      submitMessage.value = result.message
    }
  } catch {
    // 错误已经由 useProductActions 保存
  }
}
</script>

<template>
  <main class="mx-auto max-w-4xl p-6">
    <NuxtLink to="/products"> 返回商品列表 </NuxtLink>

    <p v-if="status === 'pending'">正在加载商品...</p>

    <div v-else-if="error">
      <h1 class="text-xl font-bold">商品获取失败</h1>

      <p>{{ error.message }}</p>

      <button @click="refresh()">重试</button>
    </div>

    <div v-else-if="product">
      <h1 class="text-2xl font-bold" data-testid="product-title">
        {{ product.name }}
      </h1>

      <p class="mt-4">
        {{ product.description }}
      </p>

      <div class="flex gap-3">
        <button @click="setCurrency('USD')">
          USD
        </button>

        <button @click="setCurrency('CNY')">
          CNY
        </button>

        <button @click="setCurrency('EUR')">
          EUR
        </button>
      </div>

      <ProductPricePanel
        :key="`${productId}:${currency}`"
        :product-id="productId"
        :currency="currency"
      />

      <p>库存：{{ product.stock }}</p>

      <button :disabled="submitting" @click="handleInterest">
        {{ submitting ? "提交中..." : "关注商品" }}
      </button>

      <p v-if="submitMessage">
        {{ submitMessage }}
      </p>

      <p v-if="actionError">
        {{ actionError.message }}
      </p>

      <ProductCachedSummary
        :key="productId"
        :product-id="productId"
      />
    </div>
  </main>
</template>
