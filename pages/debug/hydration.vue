<script setup lang="ts">
import {
  onMounted,
  onServerPrefetch,
  onUnmounted,
} from 'vue'
import { useProductDetail } from '~/composables/queries/useProductDetail'

if (!import.meta.dev) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Not Found',
  })
}

const environment = import.meta.server
  ? 'SERVER'
  : 'CLIENT'

console.info('[Page] setup', environment)

onServerPrefetch(() => {
  console.info('[Page] serverPrefetch')
})

onMounted(() => {
  console.info('[Page] mounted')
})

onUnmounted(() => {
  console.info('[Page] unmounted')
})

const id = useState(
  'debug:render-value',
  () => Math.random()
)

const { data } = await useProductDetail(1)

console.info('[Page] query ready', environment)
</script>

<template>
  <main class="space-y-4 p-6">
    <h1>Hydration Lab {{environment}} - {{id}}</h1>

    <p>商品：{{ data?.name }}</p>

    <NuxtLink to="/products">
      离开实验页面
    </NuxtLink>
  </main>
</template>