'use client'

import { ApplicationLayout } from '@/app/application-layout'
import { usePathname } from 'next/navigation'

export function ConsoleShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const bare = pathname === '/login' || pathname.startsWith('/auth/')

  if (bare) return children
  return <ApplicationLayout>{children}</ApplicationLayout>
}
