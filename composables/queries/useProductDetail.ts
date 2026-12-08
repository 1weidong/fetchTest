import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'

import { productEndpoints } from "~/services/endpoints/product"

import { productQueryKeys } from '~/services/product/product.keys'

import { ProductSchema } from "~/services/product/product.schema"

import type { Product } from "~/types/product"

export function useProductDetail(
  id: MaybeRefOrGetter<number | string>
) {
  const endpoint = productEndpoints

  const productId = computed(() => toValue(id))

  const url = computed(() => endpoint.detail(productId.value))

  const key = computed(() => productQueryKeys.detail(productId.value))

  return useApiFetch<Product>(endpoint.target, url, {
    key,
    deep: false,
    dedupe: "cancel",

    transform: (response) => ProductSchema.parse(response),
  })
}
