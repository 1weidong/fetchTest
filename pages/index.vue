<script setup lang="ts">
import { useDebugProducts } from '~/composables/queries/useDebugProducts'
const page = ref(1)

const {
  data,
  status,
  error,
  refresh,
} = await useDebugProducts(page, 2)

const products = computed(
  () => data.value?.list ?? [],
)


const { apiBase } = useProjectConfig()
const { appEnv,
  isProd, } = useProjectEnv()

const title = ref('Nuxt 3 工程化实践')
</script>

<template>
  <main
    class="min-h-screen bg-slate-50
           flex items-center justify-center p-6"
  >
    <div class="max-w-xl text-center">
      <h1 class="text-4xl font-bold text-slate-900">
        {{ title }}
      </h1>

      <section class="p-6">
        <h2 class="mb-4 text-xl font-bold">
          API 请求测试
        </h2>

        <p>当前页：{{ page }}</p>
        <p>请求状态：{{ status }}</p>

        <p v-if="error" class="text-red-600">
          {{ error.message }}
        </p>

        <ul v-else>
          <li
            v-for="product in products"
            :key="product.id"
          >
            {{ product.name }} - ¥{{ product.price }}
          </li>
        </ul>

        <div class="mt-4 flex gap-3">
          <button
            :disabled="page <= 1"
            @click="page--"
          >
            上一页
          </button>

          <button
            :disabled="page * 2 >= (data?.total ?? 0)"
            @click="page++"
          >
            下一页
          </button>

          <button @click="refresh()">
            刷新
          </button>
        </div>
      </section>

      <p class="mt-4 text-slate-500">
        Nuxt 3 + TypeScript + Tailwind CSS 4
      </p>

      <div>
        <p>当前环境：{{ appEnv }}</p>
        <p>API 地址：{{ apiBase }}</p>

        <div v-if="!isProd">
          当前不是生产环境
        </div>
      </div>

      <NuxtLink
        to="/about"
        class="mt-6 inline-block rounded-lg
               bg-brand-500 px-6 py-3 text-white
               hover:bg-brand-600"
      >
        About
      </NuxtLink>
    </div>
  </main>
</template>