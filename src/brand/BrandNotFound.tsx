import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { APP_CONFIG } from '#shared/config/app'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

import { BrandShell } from './BrandShell'

export function BrandNotFound() {
  const { t } = useTranslation()

  return (
    <BrandShell>
      <Card className="w-full max-w-sm">
        <CardHeader className="space-y-1">
          <span className="font-mono text-xs text-muted-foreground">404</span>
          <CardTitle>
            <h1 className="text-lg font-semibold tracking-tight">{APP_CONFIG.title}</h1>
          </CardTitle>
          <CardDescription>{APP_CONFIG.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button nativeButton={false} render={<Link to="/" />}>
            {t('layouts.links.home_aria_label')}
          </Button>
          <Button variant="outline" nativeButton={false} render={<Link to="/dashboard/links" />}>
            {t('dashboard.title')}
          </Button>
        </CardContent>
      </Card>
    </BrandShell>
  )
}
