<script setup lang="ts">
import { useUserStore } from '~/stores/user'

const userStore = useUserStore()

const {
  user,
  status,
  isLoggedIn,
  isInitialized,
} = storeToRefs(userStore)
</script>

<template>
  <main class="p-6">
    <h1>Session 初始化测试</h1>

    <p>初始化完成：{{ isInitialized }}</p>
    <p>状态：{{ status }}</p>
    <p>是否登录：{{ isLoggedIn }}</p>

    <template v-if="user">
      <p>用户 ID：{{ user.id }}</p>
      <p>用户名：{{ user.displayName }}</p>
      <p>邮箱：{{ user.email }}</p>
    </template>

    <p v-if="status === 'guest'">
      当前没有有效 Session
    </p>

    <p v-if="status === 'error'">
      无法获取当前用户信息
    </p>
  </main>
</template>