<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold">
      设置中心
    </h1>

    <nav class="my-4 flex gap-4">
      <NuxtLink to="/settings">概览</NuxtLink>
      <NuxtLink to="/settings/profile">个人资料</NuxtLink>
    </nav>

    <NuxtPage />
  </div>
</template>