<script setup lang="ts">
const route = useRoute()

const mode = computed(() =>
  String(route.params.mode),
)

const key = computed(() =>
  `render-lab:${mode.value}`,
)

const { data } = await useAsyncData(key, () => {
  const snapshot = {
    generatedAt: new Date().toISOString(),

    environment: import.meta.server
      ? 'SERVER'
      : 'CLIENT',
  }

  console.info('[Render Lab]', {
    mode: mode.value,
    ...snapshot,
  })

  return Promise.resolve(snapshot)
})
</script>

<template>
  <main>
    <h1>Rendering Lab: {{ mode }}</h1>

    <p>数据生成环境：{{ data?.environment }}</p>

    <p id="render-marker">{{ data?.generatedAt }}</p>
  </main>
</template>