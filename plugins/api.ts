export default defineNuxtPlugin(() => {
    const config = useRuntimeConfig()

    const createClient = (baseURL: string) => {
        return $fetch.create({
            baseURL,
            timeout: 10000,

            onRequest({ options}) {
                options.headers.set(
                    'X-App-Environment',
                    config.public.appEnv || 'development',
                )
            },

            onResponseError({ response }) {
                if (import.meta.dev) {
                    console.warn(
                        '[API Error]',
                        response.status,
                        response.statusText,
                    )
                }
            },
        })
    }

    return {
        provide: {
            api: createClient(config.public.apiBase),
            catalogApi: createClient(config.public.catalogApiBase)
        }
    }
})