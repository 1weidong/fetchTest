import { assertApiBaseURL, assertApiPath } from "./api-security"

export interface ApiClientOptions {
  baseURL: string
  sessionCookie?: string
}

export function createApiClient({
  baseURL,
  sessionCookie,
}: ApiClientOptions) {
  const trustedBaseURL = assertApiBaseURL(baseURL)

  return $fetch.create({
    baseURL: trustedBaseURL,
    credentials: "include",
    timeout: 10_000,
    retry: 0,
    redirect: "error",

    onRequest({ request, options }) {
      // 强制使用初始化时批准的地址
      assertApiPath(request)

      options.baseURL = trustedBaseURL
      options.credentials = "include"
      options.redirect = "error"
      options.retry = 0

      options.headers.set("Accept", "application/json")
      options.headers.set("X-App-Client", "nuxt3-demo")

      // SSR：只发送当前请求允许的 Session
      if (import.meta.server) {
        options.headers.delete("Cookie")

        if (sessionCookie) {
          options.headers.set("Cookie", sessionCookie)
        }
      }
    },

    onResponseError({ response }) {
      if (import.meta.dev) {
        console.warn("[API]", response.status)
      }
    },
  })
}
