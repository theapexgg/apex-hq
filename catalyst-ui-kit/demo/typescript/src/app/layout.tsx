import { ConsoleShell } from '@/app/console-shell'
import { requireStaffUser } from '@/lib/apex-auth'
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

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const path = headers().get('x-hq-path') ?? ''
  const isPublic = path === '/login' || path.startsWith('/auth/')

  if (!isPublic) {
    await requireStaffUser()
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
      <body className="bg-zinc-950 text-zinc-100">
        <ConsoleShell>{children}</ConsoleShell>
      </body>
    </html>
  )
}
