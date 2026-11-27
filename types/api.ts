export const API_TARGETS = [
  'main',
  'catalog',
  'pricing',
] as const

export type ApiTarget =
  typeof API_TARGETS[number]

export type ApiBaseUrls = Record<ApiTarget, string>