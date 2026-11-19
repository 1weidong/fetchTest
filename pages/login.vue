<script setup lang="ts">
definePageMeta({
    layout: false,
    middleware: ['guest'],
})

const route = useRoute()

const login = async () => {
  const token = useCookie<string | null>('demo-token', {
    sameSite: 'lax',
    path: '/',
  })

  // 仅供本阶段本地练习
  token.value = 'demo-login-token'

  const redirect = route.query.redirect

  // 防止重定向到外部地址
  const target =
    typeof redirect === 'string'
    && redirect.startsWith('/')
    && !redirect.startsWith('//')
    && !redirect.startsWith('/\\')
      ? redirect
      : '/account'

  await navigateTo(target, {
    replace: true,
  })
}
</script>

<template>
  <main class="flex min-h-screen items-center justify-center">
    <div class="rounded-lg border p-8">
      <h1 class="mb-6 text-2xl font-bold">
        登录页面
      </h1>

      <button
        class="rounded bg-blue-600 px-4 py-2 text-white"
        @click="login"
      >
        模拟登录
      </button>
    </div>
  </main>
</template>

<style scoped lang="scss"></style>
