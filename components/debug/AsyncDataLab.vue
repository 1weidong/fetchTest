<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  mode: 'fixed' | 'dynamic'
}>()

const nuxtApp = useNuxtApp()

const productId = ref(1)

let sequence = 0

const key = computed(() =>
  props.mode === 'fixed'
    ? 'debug:async-data:fixed'
    : `debug:async-data:dynamic:${productId.value}`,
)

// 模拟支持取消的异步请求
function delay(
  ms: number,
  signal: AbortSignal,
): Promise<void> {
  signal.throwIfAborted()

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort)

      resolve()
    }, ms)

    function abort() {
      clearTimeout(timer)

      reject(signal.reason)
    }

    signal.addEventListener(
      'abort',
      abort,
      { once: true },
    )
  })
}

const {
  data,
  status,
  error,
  refresh,
  clear,
} = useAsyncData(
  key,

  async (_nuxtApp, { signal }) => {
    const requestId = ++sequence

    // 保存请求发起时的参数快照
    const id = productId.value

    console.info('[AsyncData Lab] Start', {
      requestId,
      productId: id,
      key: key.value,
    })

    try {
      // 商品 1 响应较慢，商品 2 响应较快
      await delay(
        id === 1 ? 1200 : 200,
        signal,
      )

      console.info('[AsyncData Lab] Resolve', {
        requestId,
        productId: id,
      })

      return {
        productId: id,
        requestId,
        fetchedAt: Date.now(),
      }
    }
    catch (error) {
      console.info('[AsyncData Lab] Rejected', {
        requestId,
        aborted: signal.aborted,
      })

      throw error
    }
  },

  {
    server: false,

    deep: false,

    dedupe: 'cancel',

    watch: props.mode === 'fixed'
      ? [productId]
      : [],
  },
)

async function compareDedupe(
  dedupe: 'cancel' | 'defer',
) {
  const first = refresh({ dedupe })

  const second = refresh({ dedupe })

  await Promise.all([
    first,
    second,
  ])
}

function clearByKey() {
  nuxtApp.runWithContext(() => {
    clearNuxtData(key.value)
  })
}
</script>

<template>
  <section class="space-y-4 rounded border p-4">
    <p>Mode: {{ mode }}</p>

    <p>Key: {{ key }}</p>

    <p>当前商品 ID：{{ productId }}</p>

    <p>状态：{{ status }}</p>

    <p>
      返回商品 ID：
      {{ data?.productId ?? '无数据' }}
    </p>

    <pre>{{ data }}</pre>

    <p v-if="error">
      Query error
    </p>

    <div class="flex flex-wrap gap-3">
      <button @click="productId = 1">
        商品 1
      </button>

      <button @click="productId = 2">
        商品 2
      </button>

      <button @click="refresh()">
        Refresh
      </button>

      <button @click="compareDedupe('cancel')">
        Cancel × 2
      </button>

      <button @click="compareDedupe('defer')">
        Defer × 2
      </button>

      <button @click="clear()">
        Clear
      </button>

      <button @click="clearByKey">
        ClearNuxtData
      </button>
    </div>
  </section>
</template>