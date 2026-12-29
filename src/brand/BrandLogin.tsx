import { useTranslation } from 'react-i18next'

import { LoginForm } from '@/components/login/LoginForm'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

import { BrandShell } from './BrandShell'

export function BrandLogin() {
  const { t } = useTranslation()

  return (
    <BrandShell>
      <Card className="w-full max-w-sm">
        <CardHeader className="space-y-1.5">
          <CardTitle>
            <h1 className="text-lg font-semibold tracking-tight text-balance">
              {t('login.title')}
            </h1>
          </CardTitle>
          <CardDescription>{t('login.description')}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <LoginForm />
        </CardContent>
      </Card>
    </BrandShell>
  )
}
