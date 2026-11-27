import type { $Fetch } from 'ofetch'

export interface ApiClientOptions {
  baseURL: string
  sessionCookie?: string
}

export function createApiClient({
  baseURL,
  sessionCookie,
}: ApiClientOptions): $Fetch {
  return $fetch.create({
    baseURL,

    // 浏览器按 Cookie 策略携带凭据
    credentials: 'include',

    // 请求超时时间
    timeout: 10_000,

    // 默认不自动重试
    retry: 0,

    // 禁止自动跟随重定向
    redirect: 'error',

    onRequest({ options }) {
      options.headers.set(
        'Accept',
        'application/json',
      )

      options.headers.set(
        'X-App-Client',
        'nuxt3-demo',
      )

      if (import.meta.server) {
        // 不信任调用方自行传入的 Cookie
        options.headers.delete('Cookie')

        if (sessionCookie) {
          options.headers.set(
            'Cookie',
            sessionCookie,
          )
        }
      }
    },

    onRequestError({ error }) {
      if (import.meta.dev) {
        console.error('[API Request Error]', error)
      }
    },

    onResponseError({ response }) {
      if (import.meta.dev) {
        console.warn(
          '[API Response Error]',
          response.status,
          response.statusText,
        )
      }
    },
  })
}