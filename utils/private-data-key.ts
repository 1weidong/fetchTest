import type { ApiTarget } from '~/types/api'

import { createApiDataKey } from '~/utils/api-data-key'

export function createPrivateDataKey(
    target: ApiTarget,
    epoch: number,
    key: string
): string {
    return createApiDataKey(
        target,
        `private:${epoch}:${key}`
    )
}

export function isPrivateDataKey(key: string): boolean {
    return /^api:[^:]+:private:/.test(key)
}