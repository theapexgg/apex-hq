import { LoginForm } from '@/app/login/login-form'
import { clearSessionCookie, getSessionUser, isLocalAuthBypass, isStaffUser } from '@/lib/apex-auth'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { Suspense } from 'react'

export const metadata: Metadata = { title: 'Login' }
export const dynamic = 'force-dynamic'

export default async function LoginPage() {
  if (isLocalAuthBypass()) {
    redirect('/')
  }

  const user = await getSessionUser()
  if (isStaffUser(user)) {
    redirect('/')
  }
  if (user && !isStaffUser(user)) {
    clearSessionCookie()
  }

  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center text-sm text-[var(--apex-text-muted)]">
          Loading…
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  )
}
