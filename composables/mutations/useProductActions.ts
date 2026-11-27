import { productEndpoints } from "~/services/endpoints/product"
import { createProductApi } from "~/services/product/product.api"

export function useProductActions() {
  const api = createProductApi(useApiClient(productEndpoints.target))

  const submitting = ref(false)
  const error = shallowRef<Error | null>(null)

  async function registerInterest(id: number) {
    if (submitting.value) {
      return null
    }

    submitting.value = true
    error.value = null

    try {
      return await api.registerInterest(id)
    } catch (cause) {
      error.value = cause instanceof Error ? cause : new Error("操作失败")

      throw error.value
    } finally {
      submitting.value = false
    }
  }

  return {
    submitting: readonly(submitting),
    error: readonly(error),
    registerInterest,
  }
}
