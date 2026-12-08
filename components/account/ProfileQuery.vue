<script setup lang="ts">
import { computed } from 'vue'
import { useAccountProfile } from '~/composables/queries/useAccountProfile'

const userStore = useUserStore()

const scope = usePrivateDataScope()

const epoch = scope.epoch.value

const {
  data: profile,
  status,
} = useAccountProfile()

const visibleProfile = computed(() => {
  if (
    !scope.isCurrent(epoch)
    || !userStore.isLoggedIn
    || !profile.value
    || profile.value.id !== userStore.user?.id
  ) {
    return null
  }

  return profile.value
})
</script>

<template>
  <section v-if="visibleProfile">
    <p>{{ visibleProfile.displayName }}</p>
    <p>{{ visibleProfile.email }}</p>
  </section>

  <p v-else-if="status === 'error'">
    暂时无法获取用户资料
  </p>

  <p v-else>
    正在获取用户资料...
  </p>
</template>