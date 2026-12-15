<script setup lang="ts">
const { apiBase } = useProjectConfig()
const { appEnv, isProd } = useProjectEnv()

const title = ref("Nuxt 3 工程化实践")
</script>

<template>
  <main class="min-h-screen bg-slate-50 flex items-center justify-center p-6">
    <div class="max-w-xl text-center">
      <h1 class="text-4xl font-bold text-slate-900">
        {{ title }}
      </h1>

      <p class="mt-4 text-slate-500">Nuxt 3 + TypeScript + Tailwind CSS 4</p>

      <div>
        <p>当前环境：{{ appEnv }}</p>
        <p>API 地址：{{ apiBase }}</p>

        <div v-if="!isProd">当前不是生产环境</div>
      </div>

      <NuxtLink
        to="/about"
        class="mt-6 inline-block rounded-lg bg-brand-500 px-6 py-3 text-white hover:bg-brand-600"
      >
        About
      </NuxtLink>
      <NuxtLink
        to="/debug/async-cache"
        class="mt-6 inline-block rounded-lg bg-brand-500 px-6 py-3 text-white hover:bg-brand-600"
      >
        Async Cache
      </NuxtLink>
      <NuxtLink
        to="/debug/hydration"
        class="mt-6 inline-block rounded-lg bg-brand-500 px-6 py-3 text-white hover:bg-brand-600"
      >
        hydration
      </NuxtLink>
    </div>
  </main>
</template>
