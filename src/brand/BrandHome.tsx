import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { APP_CONFIG } from '#shared/config/app'

import { BRAND_LOGO, BRAND_SITE } from './config'

export function BrandHome() {
  const { t } = useTranslation()

  return (
    <div className="brand-home">
      <header className="brand-home-header">
        <Link className="brand-home-dashboard" to="/dashboard">
          {t('dashboard.title')}
        </Link>
      </header>

      <main className="brand-home-hero">
        <img src={BRAND_LOGO} alt="" width={76} height={76} fetchPriority="high" />
        <h1>{APP_CONFIG.title}</h1>
        <p>{APP_CONFIG.description}</p>
        <a className="brand-home-visit" href={BRAND_SITE}>
          Visit Brand Forge
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </main>
    </div>
  )
}
