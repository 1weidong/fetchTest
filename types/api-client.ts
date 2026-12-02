/**
 * 当前 Nuxt 项目统一使用的 HTTP Client 类型。
 *
 * 与 useApiClient() 返回的 Nuxt $fetch 保持一致。
 */
export type ApiHttpClient = typeof $fetch