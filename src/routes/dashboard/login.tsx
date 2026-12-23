import { createFileRoute } from '@tanstack/react-router'

import { BrandShell } from '@/brand/BrandShell'
import { LoginCard } from '@/components/login/LoginCard'

export const Route = createFileRoute('/dashboard/login')({
  ssr: false,
  component: LoginPage,
})

function LoginPage() {
  return (
    <BrandShell>
      <LoginCard />
    </BrandShell>
  )
}
