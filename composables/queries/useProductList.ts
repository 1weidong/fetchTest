import type { MaybeRefOrGetter } from 'vue'

import { productEndpoints } from '~/services/endpoints/product'
import { ProductListSchema } from '~/services/product/product.schema'
import type { ProductListResponse, ProductListFilters } from '~/types/product'

export function useProductList(
    filter: MaybeRefOrGetter<ProductListFilters>
) {
    const endPoint = productEndpoints

    const query = computed(() => {
        const value = toValue(filter)

        return {
            page: value.page,
            pageSize: value.pageSize,
            q: value.q,
            sort: value.sort
        }
    })

    const key = computed(() => {
        const { page, pageSize, q, sort } = query.value

        return [
            'products',
            'list',
            page,
            pageSize,
            sort,
            encodeURIComponent(q),
        ].join(':')
    })

    return useApiFetch<ProductListResponse>(
        endPoint.target,
        endPoint.list,
        {
            key,
            query,
            dedupe: 'cancel',

            transform: response => 
                ProductListSchema.parse(response),

        }
    ) 
}