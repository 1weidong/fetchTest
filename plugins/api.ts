import { getCookie } from 'h3'
import { createApiBaseUrls } from '~/utils/api-config'
import { createApiClient } from '~/utils/createApiClient'

const SESSION_COOKIE_NAME = 'demo-token'

export default defineNuxtPlugin(() => {
    const config = useRuntimeConfig()

    const baseUrls = createApiBaseUrls({
        main: config.public.mainApiBase,
        catalog: config.public.catalogApiBase,
        pricing: config.public.pricingApiBase
    })

    let sessionCookie: string | undefined

    if (import.meta.server) {
        const event = useRequestEvent()

        if (event) {
            const session = getCookie(
                event,
                SESSION_COOKIE_NAME
            )

            if (session) {
                sessionCookie =
                    `${SESSION_COOKIE_NAME}=${encodeURIComponent(session)}`
            }
        }
    }

    const clients = {
        main: createApiClient({
            baseURL: baseUrls.main,
            sessionCookie
        }),
        
        catalog: createApiClient({
        baseURL: baseUrls.catalog,
        sessionCookie,
        }),

        pricing: createApiClient({
        baseURL: baseUrls.pricing,
        sessionCookie,
        }),
    }

    return {
        provide: {
            apiClients: clients
        }
    }
})