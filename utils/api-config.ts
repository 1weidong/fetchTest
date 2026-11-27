import type { ApiBaseUrls } from "~/types/api";


export function createApiBaseUrls(
    config: ApiBaseUrls
): Readonly<ApiBaseUrls> {
    return {
        main: config.main,
        catalog: config.catalog,
        pricing: config.pricing
    }
}
