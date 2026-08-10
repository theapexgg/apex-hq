'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function DiscordCallbackPage() {
  const params = useSearchParams()
  const router = useRouter()
  const [message, setMessage] = useState('Signing in with Discord…')

  useEffect(() => {
    const code = params.get('code')
    if (!code) {
      router.replace('/login?error=missing_discord_code')
      return
    }

    ;(async () => {
      try {
        const res = await fetch('/api/auth/discord', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code }),
        })
        if (res.status === 404) {
          router.replace('/login?error=discord_not_linked')
          return
        }
        if (res.status === 403) {
          router.replace('/login?error=forbidden')
          return
        }
        if (!res.ok) {
          setMessage('Discord login failed. Try again.')
          window.setTimeout(() => router.replace('/login?error=discord_failed'), 1600)
          return
        }
        router.replace('/')
        router.refresh()
      } catch {
        setMessage('Discord login failed. Try again.')
        window.setTimeout(() => router.replace('/login?error=discord_failed'), 1600)
      }
    })()
  }, [params, router])

  return (
    <div className="flex min-h-dvh items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10">
        <h1 className="text-lg font-semibold">Discord</h1>
        <p className="mt-2 text-sm text-zinc-500">{message}</p>
        <a href="/login" className="mt-4 inline-block text-sm font-medium underline">
          Back to login
        </a>
      </div>
    </div>
  )
}
