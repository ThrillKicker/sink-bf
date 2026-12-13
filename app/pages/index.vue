<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

definePageMeta({ layout: false })

const title = 'Brand Forge Links'
const description = 'Clean, shareable links from Brand Forge.'
const origin = useRequestURL().origin
const logo = '/brand-forge-logo.png'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogSiteName: title,
  ogDescription: description,
  ogImage: `${origin}${logo}`,
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: `${origin}${logo}`,
  twitterCard: 'summary',
})

useHead({
  link: [{ rel: 'canonical', href: `${origin}/` }],
  meta: [{ name: 'theme-color', content: '#0a0a0a' }],
})
</script>

<template>
  <div :class="$style.home">
    <header :class="$style.header">
      <NuxtLink :class="$style.dashboard" to="/dashboard">
        {{ $t('dashboard.title') }}
      </NuxtLink>
    </header>

    <main :class="$style.hero">
      <img :src="logo" alt="" width="76" height="76" fetchpriority="high">
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
      <a :class="$style.visit" href="https://forgeyourbrand.today/">
        Visit Brand Forge
        <ArrowUpRight :size="17" aria-hidden="true" />
      </a>
    </main>
  </div>
</template>

<style module>
.home {
  display: grid;
  grid-template-rows: auto 1fr;
  min-block-size: 100svh;
  color: #e7e3df;
  color-scheme: dark;
  background: radial-gradient(ellipse at 50% 34%, #161616 0%, #0a0a0a 64%);
}

.header {
  display: flex;
  justify-content: flex-end;
  padding: max(1rem, env(safe-area-inset-top)) clamp(1.25rem, 4vw, 3rem) 0;
}

.dashboard,
.visit {
  display: inline-flex;
  min-block-size: 2.75rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
}

.dashboard {
  padding-inline: 0.5rem;
  color: #b9b3ac;
}

.dashboard:hover {
  color: #e7e3df;
  text-decoration: underline;
  text-underline-offset: 0.25em;
}

.hero {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 2.5rem 1.25rem clamp(4.5rem, 12svh, 8rem);
  text-align: center;
}

.hero h1 {
  margin-block-start: 1.5rem;
  font-size: clamp(2.5rem, 7.5vw, 5rem);
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 1.05;
  text-wrap: balance;
}

.hero p {
  margin-block-start: 0.75rem;
  color: #b9b3ac;
  font-size: clamp(1rem, 2.25vw, 1.25rem);
}

.visit {
  margin-block-start: 1.75rem;
  border: 1px solid hsl(8 66% 52%);
  border-radius: 0.375rem;
  padding-inline: 1rem;
  color: #fff;
  background: hsl(8 66% 42%);
}

.visit:hover {
  background: hsl(8 66% 45%);
}

.dashboard:focus-visible,
.visit:focus-visible {
  outline: 2px solid #e7e3df;
  outline-offset: 4px;
}
</style>
