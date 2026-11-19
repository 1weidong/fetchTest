export function useProjectEnv() {
    const config = useRuntimeConfig()

    const appEnv = config.public.appEnv

    return {
        appEnv,
        apiBase: config.public.apiBase,

        isDev: appEnv === 'development',
        isTest: appEnv === 'test',
        isProd: appEnv === 'production',
    }
}