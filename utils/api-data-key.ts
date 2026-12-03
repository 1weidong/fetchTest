import type { ApiTarget } from '@/types/api'

export function createApiDataKey(
    target: ApiTarget,
    key: string
): string {
    return `api:${target}:${key}`
}