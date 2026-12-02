<script setup lang="ts">
import { createAuthApi } from '~/services/auth/auth.api'
import { authEndpoints } from '~/services/endpoints/auth'
import { useUserStore } from '~/stores/user'
import { useCartPersistence } from '~/composables/useCartPersistence'

const userStore = useUserStore()

useCartPersistence(userStore)

const authApi = createAuthApi(
  useApiClient(authEndpoints.target)
)

await callOnce(
  'auth: initialize',
  () => userStore.initialize(authApi)
)
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style scoped lang="scss"></style>

