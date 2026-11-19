import type { Product, ProductListResponse } from "~/types/product";

export interface GetProductListParams {
  page: number
  pageSize: number
}

const urls = {
  list: '/products',
  detail: (id: number | string) =>
    `/products/${encodeURIComponent(id)}`,
}

export function useProductApi() {
  const { $api } = useNuxtApp()
   

  return {
    getList(params: GetProductListParams) {
      return $api<ProductListResponse>(urls.list, {
        query: params,
      })
    },

    getDetail(id: number | string) {
      return $api<Product>(urls.detail(id))
    },
  }
} 