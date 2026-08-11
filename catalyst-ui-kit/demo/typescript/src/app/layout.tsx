import { ConsoleShell } from '@/app/console-shell'
import { requireStaffUser } from '@/lib/apex-auth'
import { getLiveNetworkSnapshot } from '@/lib/live'
import { headers } from 'next/headers'
import type { Metadata } from 'next'
import type React from 'react'
import '@/styles/tailwind.css'

export const metadata: Metadata = {
  title: {
    template: '%s · Apex HQ',
    default: 'Headquarters · Apex HQ',
  },
  description: 'APEX Network operations console — staff only.',
  robots: { index: false, follow: false, nocache: true },
  themeColor: '#c99a3f',
}

function displayUser(user: {
  ign?: string | null
  username?: string | null
  name?: string | null
  discordUsername?: string | null
  role?: string | null
}) {
  const displayName =
    user.ign || user.username || user.name || user.discordUsername || 'Staff'
  const role = user.role || 'Staff'
  const parts = String(displayName).trim().split(/\s+/).filter(Boolean)
  const initials =
    parts.length >= 2
      ? `${parts[0]![0]}${parts[1]![0]}`.toUpperCase()
      : String(displayName).slice(0, 2).toUpperCase()
  return { displayName: String(displayName), role: String(role), initials }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const path = headers().get('x-hq-path') ?? ''
  const isPublic = path === '/login' || path.startsWith('/auth/')

  let live:
    | {
        playersOnline: number
        playersMax: number
        mcOnline: boolean
        discordOnline: number
        discordMembers: number
      }
    | undefined
  let user: { displayName: string; role: string; initials: string } | undefined

  if (!isPublic) {
    const staff = await requireStaffUser()
    user = displayUser(staff)
    try {
      const snap = await getLiveNetworkSnapshot()
      live = {
        playersOnline: snap.minecraft.playersOnline,
        playersMax: snap.minecraft.playersMax,
        mcOnline: snap.minecraft.online,
        discordOnline: snap.discord.onlineCount,
        discordMembers: snap.discord.memberCount,
      }
    } catch {
      live = undefined
    }
  }

  return (
    <html lang="en" className="dark antialiased" style={{ colorScheme: 'dark' }}>
      <head>
        <meta name="robots" content="noindex, nofollow, noarchive" />
        <meta name="theme-color" content="#c99a3f" />
        <meta name="color-scheme" content="dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[var(--apex-bg)] text-[var(--apex-text)]">
        <ConsoleShell live={live} user={user}>
          {children}
        </ConsoleShell>
      </body>
    </html>
  )
}
