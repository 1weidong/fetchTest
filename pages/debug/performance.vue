<script setup lang="ts">
import { createProductApi } from
  '~/services/product/product.api'

import { createPricingApi } from
  '~/services/pricing/pricing.api'

import { productEndpoints } from
  '~/services/endpoints/product'

import { pricingEndpoints } from
  '~/services/endpoints/pricing'

if (!import.meta.dev) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Not Found',
  })
}

const route = useRoute()

// 本次实验每次通过完整文档访问切换模式
const mode =
  route.query.mode === 'parallel'
    ? 'parallel'
    : 'serial'

const productApi = createProductApi(
  useApiClient(productEndpoints.target),
)

const pricingApi = createPricingApi(
  useApiClient(pricingEndpoints.target),
)

const { data, status, error } = await useAsyncData(
  `debug:performance:${mode}`,

  async (_nuxtApp, { signal }) => {
    const start = performance.now()

    async function loadProduct() {
      return productApi.getDetail(1, signal)
    }

    async function loadPrice() {
      return pricingApi.getProductPrice(
        1,
        'USD',
        signal,
      )
    }

    const result = mode === 'parallel'
      ? await Promise.all([
          loadProduct(),
          loadPrice(),
        ])
      : [
          await loadProduct(),
          await loadPrice(),
        ] as const

    const [product, price] = result

    const durationMs = Math.round(
      performance.now() - start,
    )

    console.info('[Performance Lab]', {
      mode,
      durationMs,
    })

    return {
      product,
      price,
      durationMs,
    }
  },

  {
    deep: false,
    dedupe: 'cancel',
  },
)
</script>

<template>
  <main class="p-6">
    <h1>Performance Lab</h1>

    <p>请求方式：{{ mode }}</p>

    <p>状态：{{ status }}</p>

    <template v-if="data">
      <p>商品：{{ data.product.name }}</p>

      <p>
        价格：{{ data.price.amountMinor / 100 }}
        {{ data.price.currency }}
      </p>

      <p>查询总耗时：{{ data.durationMs }} ms</p>
    </template>

    <p v-if="error">
      数据获取失败
    </p>

    <div class="flex gap-4">
      <NuxtLink
        external
        to="/debug/performance?mode=serial"
      >
        串行实验
      </NuxtLink>

      <NuxtLink
        external
        to="/debug/performance?mode=parallel"
      >
        并行实验
      </NuxtLink>
    </div>
  </main>
</template>