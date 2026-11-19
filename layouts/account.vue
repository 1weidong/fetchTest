<template>
  <div class="min-h-screen">
    <header class="border-b p-4">
      <NuxtLink to="/">返回首页</NuxtLink>
    </header>

    <div class="flex">
      <aside class="w-56 border-r p-4">
        <nav class="flex flex-col gap-3">
          <NuxtLink to="/account">
            Dashboard
          </NuxtLink>

          <NuxtLink to="/account/orders">
            我的订单
          </NuxtLink>
        </nav>
      </aside>

      <main class="flex-1 p-6">
        <slot />
      </main>
    </div>
  </div>
</template>