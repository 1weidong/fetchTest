<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: ['auth'],
})

const logout = async () => {
  const token = useCookie<string | null>('demo-token')

  token.value = null

  await navigateTo('/login', {
    replace: true,
  })
}

console.log('[orders setup]', import.meta.server ? 'server' : 'client')
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold">
      我的订单
    </h1>

    <p class="mt-4">
      当前为模拟登录状态。
    </p>

    <button
      class="mt-6 rounded bg-red-600 px-4 py-2 text-white"
      @click="logout"
    >
      退出登录
    </button>
  </div>
</template>