import type { ApiHttpClient } from '~/types/api-client'


import { authEndpoints } from '../endpoints/auth'

import {
    CurrentUserSchema,
    AuthSuccessSchema
} from './auth.schema'

import type {
    CurrentUser
} from './auth.schema'


export function createAuthApi(http: ApiHttpClient) {
    return {
        async getCurrentUser(
            signal?: AbortSignal
        ): Promise<CurrentUser> {
            const response = await http<unknown>(
                authEndpoints.currentUser,
                {
                    method: 'GET',
                    signal,
                    cache: 'no-store',
                }
            )

            return CurrentUserSchema.parse(response)
        },

        async login() {
            const response = await http<unknown>(
                authEndpoints.login,
                {
                method: 'POST',
                },
            )

            return AuthSuccessSchema.parse(response)
        },

        async logout() {
            const response = await http<unknown>(
                authEndpoints.logout,
                {
                method: 'POST',
                },
            )

            return AuthSuccessSchema.parse(response)
        },
    }
}

export type AuthApi = 
    ReturnType<typeof createAuthApi>