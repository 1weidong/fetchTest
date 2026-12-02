<script setup lang="ts">
import { useProductPreferencesStore } from '~/stores/productPreferences'

const store = useProductPreferencesStore()

const { viewMode } = storeToRefs(store)

const { setViewMode } = store
</script>

<template>
  <div class="flex items-center gap-2">
    <button
      type="button"
      :aria-pressed="viewMode === 'grid'"
      @click="setViewMode('grid')"
    >
      网格
    </button>

    <button
      type="button"
      :aria-pressed="viewMode === 'list'"
      @click="setViewMode('list')"
    >
      列表
    </button>
  </div>
</template>
