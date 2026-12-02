import type { ApiTarget } from "~/types/api"

export const authEndpoints = {
    target: 'main',

    currentUser: '/auth/me',

    login: '/auth/demo-login',

    logout: '/auth/logout',
} as const satisfies {
    target: ApiTarget
    currentUser: string
    login: string
    logout: string
}