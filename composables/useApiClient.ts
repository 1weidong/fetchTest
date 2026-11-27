import type { ApiTarget } from '~/types/api'

export function useApiClient(target: ApiTarget) {
    const { $apiClients } = useNuxtApp()

    return $apiClients[target]
}