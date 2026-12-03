<script setup lang="ts">
const nuxtApp = useNuxtApp()
const productApi = useProductApi()

const key = 'debug:ssr:product:1'

if (import.meta.dev) {
  onMounted(() => {
    console.info(
      '[SSR Lab] Payload contains product:',
      nuxtApp.payload.data[key] !== undefined,
    )
  })
}


const { data } = await useAsyncData(
  key,
  (_nuxtApp, { signal }) =>
    productApi.getDetail(1, signal),
)

</script>

<template>
  <main class="p-6">
    <h1>SSR 请求实验</h1>

    <pre>{{ data }}</pre>
  </main>
</template>