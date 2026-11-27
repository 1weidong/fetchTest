import type { MaybeRefOrGetter } from 'vue'

import { productEndpoints } from '~/services/endpoints/product'
import { ProductListSchema } from '~/services/product/product.schema'
import type { ProductListResponse } from '~/types/product'

export function useProductList(
    page: MaybeRefOrGetter,
    pageSize= 10,
) {
    const endPoint = productEndpoints

    const query = computed(() => ({
        page: toValue(page),
        pageSize
    }))

    const key = computed(
        () => `products:list:${query.value.page}:${query.value.pageSize}`,
    )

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