<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const cartStore = useCartStore()

const { itemCount } = storeToRefs(cartStore)
</script>

<template>
  <NuxtLink to="/cart">
    购物车（{{ itemCount }}）
  </NuxtLink>
</template>