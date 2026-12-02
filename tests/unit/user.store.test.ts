import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import {
  createPinia,
  setActivePinia,
} from 'pinia'

import { useUserStore } from '../../stores/user'
import type { AuthApi } from '../../services/auth/auth.api'
import type { CurrentUser } from '../../services/auth/auth.schema'

const mockUser: CurrentUser = {
  id: 'user-1001',
  email: 'demo@example.com',
  displayName: 'Demo User',
  roles: ['customer'],
}

function deferred<T>() {
  let resolve!: (value: T) => void

  const promise = new Promise<T>((res) => {
    resolve = res
  })

  return { promise, resolve }
}

function mockAuth(
  getCurrentUser: AuthApi['getCurrentUser'],
): AuthApi {
  return {
    getCurrentUser,
    login: vi.fn(),
    logout: vi.fn(),
  }
}

describe('User Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('成功获取当前用户', async () => {
    const store = useUserStore()

    const auth = mockAuth(
      vi.fn().mockResolvedValue(mockUser),
    )

    await store.initialize(auth)

    expect(store.status).toBe('authenticated')
    expect(store.isLoggedIn).toBe(true)
    expect(store.user?.id).toBe('user-1001')
  })

  it('并发初始化只请求一次', async () => {
    const store = useUserStore()

    const request = deferred<CurrentUser>()

    const getCurrentUser = vi.fn(
      () => request.promise,
    )

    const auth = mockAuth(getCurrentUser)

    const first = store.initialize(auth)
    const second = store.initialize(auth)

    expect(getCurrentUser).toHaveBeenCalledTimes(1)

    request.resolve(mockUser)

    await Promise.all([first, second])

    expect(store.isLoggedIn).toBe(true)
  })

  it('旧请求不能覆盖退出后的状态', async () => {
    const store = useUserStore()

    const request = deferred<CurrentUser>()

    const auth = mockAuth(
      vi.fn(() => request.promise),
    )

    const initialization = store.initialize(auth)

    store.clearUser()

    // 旧请求此时才返回
    request.resolve(mockUser)

    await initialization

    expect(store.status).toBe('guest')
    expect(store.user).toBeNull()
  })

  it('401 表示未登录', async () => {
    const store = useUserStore()

    const auth = mockAuth(
      vi.fn().mockRejectedValue({
        statusCode: 401,
      }),
    )

    await store.initialize(auth)

    expect(store.status).toBe('guest')
  })

  it('500 不应该被当作未登录', async () => {
    const store = useUserStore()

    const auth = mockAuth(
      vi.fn().mockRejectedValue({
        statusCode: 500,
      }),
    )

    await store.initialize(auth)

    expect(store.status).toBe('error')
  })

  it('两个 Pinia 实例不会共享用户状态', async () => {
    const piniaA = createPinia()
    const piniaB = createPinia()

    const userA = useUserStore(piniaA)
    const userB = useUserStore(piniaB)

    const auth = mockAuth(
      vi.fn().mockResolvedValue(mockUser),
    )

    await userA.initialize(auth)

    expect(userA.isLoggedIn).toBe(true)
    expect(userB.isLoggedIn).toBe(false)
    expect(userB.user).toBeNull()
  })
})