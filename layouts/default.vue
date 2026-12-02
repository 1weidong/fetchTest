<script setup lang="ts"></script>

<template>
  <div class="min-h-screen">
    <header class="border-b p-4">
        <nav class="flex gap-4">
            <NuxtLink to="/">首页</NuxtLink>
            <NuxtLink to="/products">商品列表</NuxtLink>
            <NuxtLink to="/account">用户中心</NuxtLink>
            <CartCount />
        </nav>
    </header>
    <main>
        <slot />
    </main>

    <footer class="border-t p-4">
      Nuxt3 项目 从 0 到 1实战练习
    </footer>
  </div>
</template>

<style scoped lang="scss"></style>
