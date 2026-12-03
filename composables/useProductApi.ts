import { createProductApi } from '~/services/product/product.api'
import { productEndpoints } from '~/services/endpoints/product'

export function useProductApi() {
  return createProductApi(
    useApiClient(productEndpoints.target),
  )
}