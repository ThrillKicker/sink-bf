import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { APP_CONFIG } from '#shared/config/app'

import { BRAND_LOGO } from './config'

/** Standalone, always-dark page used for sign-in and "not found". */
export function BrandShell({ children }: { children: ReactNode }) {
  return (
    <div className="dark">
      <main
        data-brand-login
        className="flex min-h-svh flex-col items-center justify-center gap-8 bg-background px-6 py-12 text-foreground"
      >
        <Link
          to="/"
          className="flex items-center gap-3 rounded-md text-base font-semibold focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <img src={BRAND_LOGO} alt="" width={36} height={36} className="size-9" />
          {APP_CONFIG.title}
        </Link>
        {children}
      </main>
    </div>
  )
}
