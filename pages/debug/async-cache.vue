<script setup lang="ts">
import { z } from 'zod'

import { ProductSchema } from
  '~/services/product/product.schema'

const productApi = useProductApi()

const CACHE_TTL = 30 * 1000

const key = 'debug:cache:product:1'

const SnapshotSchema = z.object({
  product: ProductSchema,
  fetchedAt: z.number().int().nonnegative(),
})

type ProductSnapshot =
  z.infer<typeof SnapshotSchema>

const {
  data,
  status,
  error,
  refresh,
  clear,
} = await useAsyncData<ProductSnapshot>(
  key,

  async (_nuxtApp, { signal }) => {
    if (import.meta.dev) {
      console.info('[Cache Lab] Executing handler')
    }

    const product = await productApi.getDetail(
      1,
      signal,
    )

    return {
      product,
      fetchedAt: Date.now(),
    }
  },

  {
    getCachedData(key, nuxtApp, ctx) {
      const parsed = SnapshotSchema.safeParse(
        nuxtApp.payload.data[key],
      )

      if (!parsed.success) {
        return undefined
      }

      const cached = parsed.data

      // 1. Hydration 优先复用 SSR 数据
      if (nuxtApp.isHydrating) {
        return cached
      }

      // 2. 不建立服务端跨请求缓存
      if (import.meta.server) {
        return undefined
      }

      // 3. 主动刷新不使用本地 TTL 缓存
      if (ctx.cause !== 'initial') {
        return undefined
      }

      // 4. 判断数据是否过期
      const age = Date.now() - cached.fetchedAt

      if (age < 0 || age >= CACHE_TTL) {
        return undefined
      }

      if (import.meta.dev) {
        console.info('[Cache Lab] Cache hit')
      }

      return cached
    },

    dedupe: 'cancel',
  },
)

async function refreshByKey() {
  await refreshNuxtData(key)
}

function clearByKey() {
  clearNuxtData(key)
}

async function testDedupe(
  mode: 'cancel' | 'defer',
) {
  const first = refresh({
    dedupe: mode,
  })

  const second = refresh({
    dedupe: mode,
  })

  await Promise.all([first, second])
}
</script>

<template>
  <main class="p-6">
    <h1>AsyncData 缓存实验</h1>

    <p>状态：{{ status }}</p>

    <p v-if="error">
      商品数据获取失败
    </p>

    <template v-if="data">
      <p>商品：{{ data.product.name }}</p>
      <p>价格：{{ data.product.price }}</p>
      <p>获取时间戳：{{ data.fetchedAt }}</p>
    </template>

    <div class="my-4 flex flex-wrap gap-3">
      <button type="button" @click="refresh()">
        手动刷新
      </button>

      <button type="button" @click="refreshByKey">
        根据 Key 刷新
      </button>

      <button type="button" @click="clear()">
        清除当前数据
      </button>

      <button type="button" @click="clearByKey">
        根据 Key 清除
      </button>
    </div>

    <NuxtLink to="/products">
      返回商品列表
    </NuxtLink>

    <div>
        <button
            type="button"
            @click="testDedupe('cancel')"
        >
            测试 cancel
        </button>
    </div>

    <button
        type="button"
        @click="testDedupe('defer')"
    >
        测试 defer
    </button>
  </main>
</template>