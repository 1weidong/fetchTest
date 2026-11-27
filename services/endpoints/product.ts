import type { ApiTarget } from "~/types/api";

export const productEndpoints = {
    target: 'catalog',

    list: '/products',

    detail: (id: number | string) => `/products/${encodeURIComponent(String(id))}`,

    interest: (id: number | string) =>
    `/products/${encodeURIComponent(String(id))}/interest`,
} as const satisfies {
    target: ApiTarget
    list: string
    detail: (id: number | string) => string
    interest: (id: number | string) => string
}