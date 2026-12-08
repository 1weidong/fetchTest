<script setup lang="ts">
import { computed } from 'vue'
import { useProductPrice } from '~/composables/queries/useProductPrice'

import type { Currency } from
  '~/services/pricing/pricing.schema'

const props = defineProps<{
  productId: number
  currency: Currency
}>()

const { data, status } = useProductPrice(
  props.productId,
  props.currency,
)

const formattedPrice = computed(() => {
  if (
    !data.value
    || data.value.productId !== props.productId
    || data.value.currency !== props.currency
  ) {
    return null
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: data.value.currency,
  }).format(data.value.amountMinor / 100)
})
</script>

<template>
  <p v-if="formattedPrice">
    {{ formattedPrice }}
  </p>

  <p v-else-if="status === 'error'">
    价格暂不可用
  </p>

  <p v-else>
    正在获取价格...
  </p>
</template>