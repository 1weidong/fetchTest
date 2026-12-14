<script setup lang="ts">
import { ref } from 'vue'

if (!import.meta.dev) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Not Found',
  })
}

const nuxtApp = useNuxtApp()

const mode = ref<'fixed' | 'dynamic'>(
  'fixed',
)

const show = ref(true)

function inspectAsyncData() {
  const keys = Object.keys(
    nuxtApp._asyncData,
  ).filter(key =>
    key.startsWith('debug:async-data:'),
  )

  console.table(
    keys.map((key) => {
      const entry = nuxtApp._asyncData[key]

      return {
        key,
        deps: entry?._deps,
        initialized: entry?._init,
        status: entry?.status.value,
        hasData: entry?.data.value != null,
        hasPayload:
          nuxtApp.payload.data[key] != null,
        hasPromise:
          !!nuxtApp._asyncDataPromises[key],
      }
    }),
  )
}
</script>

<template>
  <main class="space-y-4 p-6">
    <h1>AsyncData Lab</h1>

    <div class="flex flex-wrap gap-3">
      <button @click="mode = 'fixed'">
        Fixed Key
      </button>

      <button @click="mode = 'dynamic'">
        Dynamic Key
      </button>

      <button @click="show = !show">
        {{ show ? '卸载组件' : '创建组件' }}
      </button>

      <button @click="inspectAsyncData">
        查看内部状态
      </button>
    </div>

    <DebugAsyncDataLab
      v-if="show"
      :key="mode"
      :mode="mode"
    />
  </main>
</template>