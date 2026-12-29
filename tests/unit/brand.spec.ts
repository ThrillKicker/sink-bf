import { applyBrand } from '../../src/brand/apply'
import { BrandHome } from '../../src/brand/BrandHome'
import { BrandLogin } from '../../src/brand/BrandLogin'
import { BrandNotFound } from '../../src/brand/BrandNotFound'
import { Route as RootRoute } from '../../src/routes/__root'
import { Route as LoginRoute } from '../../src/routes/dashboard/login'
import { Route as HomeRoute } from '../../src/routes/index'

const [sidebarSource = ''] = Object.values(
  import.meta.glob<string>('../../src/components/ui/sidebar.tsx', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
)

// The branding is applied from outside the author's files, so an update could drop it without a
// clash. These fail the weekly check's test build instead.
it('puts the Brand Forge pages in place of the author’s', () => {
  applyBrand()
  expect(HomeRoute.options.component).toBe(BrandHome)
  expect(LoginRoute.options.component).toBe(BrandLogin)
  expect(RootRoute.options.notFoundComponent).toBe(BrandNotFound)

  const head = JSON.stringify((RootRoute.options.head as unknown as () => unknown)())
  expect(head).toContain('{"title":"Brand Forge Links"}')
  expect(head).toContain('/brand-forge-logo.png')
  expect(head).not.toContain('favicon')
})

it('still has the sidebar names that the brand colors use', () => {
  for (const name of [
    'data-slot="sidebar-wrapper"',
    'data-slot="sidebar"',
    'data-mobile="true"',
    'sidebar-menu-button',
  ]) {
    expect(sidebarSource.includes(name), name).toBe(true)
  }
})
