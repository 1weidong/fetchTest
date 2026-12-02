<script setup lang="ts">
import { useAuthActions } from '~/composables/mutations/useAuthActions'
import { hasAsciiControlChars } from '~/utils/string-security'

const route = useRoute()

const {
  login,
  pending,
  error,
} = useAuthActions()

function getSafeRedirect(): string {
  const redirect = route.query.redirect

  if (
    typeof redirect !== 'string'
    || !redirect.startsWith('/')
    || redirect.startsWith('//')
    || redirect.includes('\\')
    || hasAsciiControlChars(redirect)
  ) {
    return '/account'
  }

  return redirect
}

async function handleLogin() {
  const success = await login()

  if (success) {
    await navigateTo(getSafeRedirect(), {
      replace: true,
    })
  }
}
</script>

<template>
  <main class="mx-auto max-w-md p-6">
    <h1 class="mb-6 text-2xl font-bold">
      登录
    </h1>

    <button
      type="button"
      :disabled="pending"
      @click="handleLogin"
    >
      {{ pending ? '登录中...' : '演示登录' }}
    </button>

    <p v-if="error" class="mt-4 text-red-600">
      登录失败，请稍后重试
    </p>
  </main>
</template>