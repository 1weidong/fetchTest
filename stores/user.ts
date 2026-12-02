import { defineStore } from 'pinia'
import { ref, computed, shallowRef } from 'vue'
import type { AuthApi } from '~/services/auth/auth.api'
import type { CurrentUser } from '~/services/auth/auth.schema'

export type UserStatus =
  | 'idle'
  | 'loading'
  | 'authenticated'
  | 'guest'
  | 'error'

function getHttpStatus(error: unknown): number | null {
  if (!error || typeof error !== 'object') {
    return null
  }

  if ('statusCode' in error &&  typeof error.statusCode === 'number') {
    return error.statusCode
  }

  if ('status' in error && typeof error.status === 'number') {
    return error.status
  }

  return null
}

export const useUserStore = defineStore('user', () => {
  // State
  const user = shallowRef<CurrentUser | null>(null)
  const status = ref<UserStatus>('idle')

  let revision = 0
  let pendingInitialization: {
    revision: number
    promise: Promise<void>
  } | null = null

  // Getters
  const isLoggedIn = computed(
    () => status.value === 'authenticated'
      && user.value !== null,
  )

  const isInitialized = computed(
    () => status.value !== 'idle'
      && status.value !== 'loading',
  )

  // Actions
  function beginSessionTransition() {
    revision++

    pendingInitialization = null
    user.value = null
    status.value = 'idle'
  }

  async function initialize(
    authApi: AuthApi,
    force = false,
  ):Promise<void> {
    if (
      pendingInitialization && pendingInitialization.revision === revision
    ) {
      return pendingInitialization.promise
    }

    if (!force && isInitialized.value && status.value !== 'error') {
      return
    }

    const requestRevision = revision
    status.value = 'loading'

    const promise = (async () => {
        try {
          const currentUser = await authApi.getCurrentUser()

          if (requestRevision !== revision) return

          user.value = currentUser
          status.value = 'authenticated'
        } catch (error) {
          if (requestRevision !== revision) return

          user.value = null
          status.value =
            getHttpStatus(error) === 401
              ? 'guest'
              : 'error'
        }
    })()

    pendingInitialization = {
      revision: requestRevision,
      promise
    }

    try {
      await promise
    } finally {
      if (
        pendingInitialization?.revision
        === requestRevision
      ) {
        pendingInitialization = null
      }
    }
  }

  function clearUser() {
    revision++

    pendingInitialization = null
    user.value = null
    status.value = 'guest'
  }

  return {
    user,
    status,
    isLoggedIn,
    isInitialized,
    initialize,
    beginSessionTransition,
    clearUser,
  }
})