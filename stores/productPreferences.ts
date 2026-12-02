import { defineStore } from 'pinia'

export type ProductViewMode = 'grid' | 'list'

export const useProductPreferencesStore = defineStore(
    'productPreferences',
    () => {
        // state
        const viewMode = useCookie<ProductViewMode>(
            'product-view-mode',
            {
                default: () => 'grid',
                maxAge: 60 * 60 * 24 * 180,
                sameSite: 'lax',
                secure: !import.meta.dev,
                path: '/',

                // 即使 Cookie 被改成非法值，也回退到 grid
                decode(raw) {
                    let value: unknown

                    try {
                        value = JSON.parse(decodeURIComponent(raw))
                    } catch {
                        value = raw
                    }
                    return value === 'list' ? 'list' : 'grid'
                }
            }
        )

        // Getters
        const isGridView = computed(
            () => viewMode.value === 'grid'
        )

        // Actions
        function setViewMode(mode: ProductViewMode) {
            viewMode.value = mode
        }

        function toggleViewMode() {
            viewMode.value =
                viewMode.value === 'grid'
                    ? 'list'
                    : 'grid'
        }

        function reset() {
            viewMode.value = 'grid'
        }

        return {
            viewMode,
            isGridView,
            setViewMode,
            toggleViewMode,
            reset
        }
    }
)
