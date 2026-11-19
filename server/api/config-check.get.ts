export default defineEventHandler(() => {
    const config = useRuntimeConfig()

    return {
        apiBase: config.public.apiBase,
        secretConfigured: Boolean(config.apiSecret)
    }
})