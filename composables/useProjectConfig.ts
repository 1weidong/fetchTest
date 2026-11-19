export function useProjectConfig() {
    const config = useRuntimeConfig()

    return {
        apiBase: config.public.apiBase,
    }
}