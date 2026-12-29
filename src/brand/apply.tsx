import { useLocation } from '@tanstack/react-router'
import type { ComponentType } from 'react'
import { useTranslation } from 'react-i18next'

import { APP_CONFIG } from '#shared/config/app'
import { useDashboardRoute } from '@/hooks/use-dashboard-route'
import { Route as RootRoute } from '@/routes/__root'
import { Route as DashboardRoute } from '@/routes/dashboard'
import { Route as LoginRoute } from '@/routes/dashboard/login'
import { Route as HomeRoute } from '@/routes/index'

import { BrandHome } from './BrandHome'
import { BrandLogin } from './BrandLogin'
import { BrandNotFound } from './BrandNotFound'
import { BRAND_LOGO, BRAND_ORIGIN } from './config'
import { useBrandTitle } from './use-brand-title'

import brandCss from './brand.css?url'

type LazyComponent = ComponentType & { preload?: () => Promise<unknown> }
type HeadResult = { meta?: Record<string, unknown>[]; links?: Record<string, unknown>[] }

const ICON_RELS = ['icon', 'apple-touch-icon']

function brandHead(head: HeadResult): HeadResult {
  return {
    ...head,
    meta: head.meta?.map((tag) => {
      if ('title' in tag) return { title: APP_CONFIG.title }
      // The logo is square, so the author's wide banner card doesn't suit it.
      return tag.name === 'twitter:card' ? { ...tag, content: 'summary' } : tag
    }),
    links: [
      ...(head.links ?? []).filter((link) => !ICON_RELS.includes(String(link.rel))),
      { rel: 'stylesheet', href: brandCss },
      { rel: 'icon', type: 'image/png', href: BRAND_LOGO },
      { rel: 'apple-touch-icon', href: BRAND_LOGO },
    ],
  }
}

function withBrandTitle(Layout: LazyComponent): LazyComponent {
  function BrandDashboard() {
    const { t } = useTranslation()
    const { pathname } = useLocation()
    const { pageTitle } = useDashboardRoute()
    useBrandTitle(t(pathname === '/dashboard/login' ? 'login.title' : pageTitle))
    return <Layout />
  }
  // The router loads the author's page code through this before showing it.
  BrandDashboard.preload = async () => Layout.preload?.()
  return BrandDashboard
}

let applied = false

/**
 * Puts the Brand Forge pages in place of the author's without editing the author's route files,
 * so their updates to those files don't clash with the branding.
 */
export function applyBrand() {
  if (applied) return
  applied = true

  const rootHead = RootRoute.options.head as unknown as () => HeadResult
  const dashboardLayout = DashboardRoute.options.component as LazyComponent

  Object.assign(RootRoute.options, {
    head: () => brandHead(rootHead()),
    notFoundComponent: BrandNotFound,
  })
  Object.assign(HomeRoute.options, {
    head: () => ({
      meta: [{ name: 'theme-color', content: '#0a0a0a' }],
      links: [{ rel: 'canonical', href: `${BRAND_ORIGIN}/` }],
    }),
    component: BrandHome,
  })
  Object.assign(LoginRoute.options, { component: BrandLogin })
  Object.assign(DashboardRoute.options, { component: withBrandTitle(dashboardLayout) })
}
