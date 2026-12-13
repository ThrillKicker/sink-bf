<script setup lang="ts">
definePageMeta({
  layout: false,
})

const { title, image } = useAppConfig()
const { t } = useI18n()

useSeoMeta({
  title: () => `${title} · ${t('login.title')}`,
  robots: 'noindex, nofollow',
})
</script>

<template>
  <main
    data-brand-login
    class="
      flex min-h-svh flex-col items-center justify-center gap-8 bg-background
      px-6 py-12 text-foreground
    "
  >
    <NuxtLink
      to="/"
      class="
        flex items-center gap-3 rounded-md text-base font-semibold
        focus-visible:ring-2 focus-visible:ring-ring
      "
    >
      <img :src="image" alt="" width="36" height="36" class="size-9">
      {{ title }}
    </NuxtLink>
    <Login />
  </main>
</template>
