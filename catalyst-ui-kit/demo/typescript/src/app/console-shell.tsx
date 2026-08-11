'use client'

import { ApplicationLayout } from '@/app/application-layout'
import { usePathname } from 'next/navigation'

export function ConsoleShell({
  children,
  live,
  user,
}: {
  children: React.ReactNode
  live?: {
    playersOnline: number
    playersMax: number
    mcOnline: boolean
    discordOnline: number
    discordMembers: number
  }
  user?: {
    displayName: string
    role: string
    initials: string
  }
}) {
  const pathname = usePathname()
  const bare = pathname === '/login' || pathname.startsWith('/auth/')

  if (bare) return children
  return (
    <ApplicationLayout live={live} user={user}>
      {children}
    </ApplicationLayout>
  )
}
