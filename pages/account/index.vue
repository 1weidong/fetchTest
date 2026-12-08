<script setup lang="ts">
import { useUserStore } from '~/stores/user'
import { useAuthActions } from '~/composables/mutations/useAuthActions'

definePageMeta({
    layout: 'account',
})

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const {
  logout,
  pending,
} = useAuthActions()

async function handleLogout() {
  const success = await logout()

  if (success) {
    await navigateTo('/login', {
      replace: true,
    })
  }
}


const {
  epoch,
  transitioning,
} = usePrivateDataScope()
</script>

<template>
  <main class="p-6">
    <h1>我的账户</h1>

    <p v-if="user">
      欢迎，{{ user.displayName }}
    </p>

    <AccountProfileQuery
      v-if="userStore.isLoggedIn && !transitioning"
      :key="epoch"
    />

    <button
      :disabled="pending"
      @click="handleLogout"
    >
      退出登录
    </button>
  </main>
</template>

<style scoped lang="scss"></style>
