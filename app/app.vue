<script setup lang="ts">
import 'vue-sonner/style.css'

const { title, description, image } = useAppConfig()
const route = useRoute()
const origin = useRequestURL().origin
const localeHead = useLocaleHead()
const colorMode = useColorMode()

useSeoMeta({
  title,
  description,
  ogType: 'website',
  ogTitle: title,
  ogSiteName: title,
  ogDescription: description,
  ogImage: `${origin}${image}`,
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: `${origin}${image}`,
  twitterCard: 'summary',
})

useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  meta: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1, viewport-fit=cover',
    },
    {
      name: 'theme-color',
      content: colorMode.value === 'dark' ? '#09090b' : '#ffffff',
    },
  ],
  link: [
    {
      rel: 'canonical',
      href: `${origin}${route.path}`,
    },
    {
      rel: 'icon',
      type: 'image/png',
      href: image,
    },
    {
      rel: 'apple-touch-icon',
      href: image,
    },
  ],
}))
</script>

<template>
  <NuxtLayout>
    <NuxtLoadingIndicator color="var(--primary)" />
    <NuxtPage />
    <Toaster position="top-center" rich-colors />
  </NuxtLayout>
</template>
