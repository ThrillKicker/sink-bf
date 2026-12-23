import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'

import { BrandHome } from '@/brand/BrandHome'
import { BRAND_ORIGIN } from '@/brand/config'
import { useRuntimeConfigStore } from '@/stores/useRuntimeConfigStore'

export const Route = createFileRoute('/')({
  ssr: true,
  head: () => ({
    meta: [{ name: 'theme-color', content: '#0a0a0a' }],
    links: [{ rel: 'canonical', href: `${BRAND_ORIGIN}/` }],
  }),
  component: HomePage,
})

function HomePage() {
  const homeURL = useRuntimeConfigStore((state) => state.config.homeURL)

  // Client-side SPA navigation back to `/` bypasses the Worker redirect check;
  // honor SINK_HOME_URL / NUXT_PUBLIC_HOME_URL once runtime config is loaded.
  useEffect(() => {
    if (homeURL && typeof window !== 'undefined') window.location.assign(homeURL)
  }, [homeURL])

  return <BrandHome />
}
