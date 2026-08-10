'use client'

import { Button } from '@/components/button'
import { Text } from '@/components/text'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'

function mapError(code: string | null) {
  if (!code) return null
  if (code === 'discord_failed' || code === 'missing_discord_code') {
    return 'Discord sign-in did not finish. Try again.'
  }
  if (code === 'discord_not_linked') {
    return 'That Discord account is not linked yet — link it on theapex.gg first.'
  }
  if (code === 'forbidden') {
    return 'Staff only. Your Discord account is not authorized for Headquarters.'
  }
  return code.replace(/_/g, ' ')
}

function DiscordIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="fill-current">
      <path d="M20.33,1.523A19.849,19.849,0,0,0,15.379,0a13.6,13.6,0,0,0-.634,1.289,18.439,18.439,0,0,0-5.5,0A13.661,13.661,0,0,0,8.615,0,19.989,19.989,0,0,0,3.66,1.527,20,20,0,0,0,.1,15.141h0A19.958,19.958,0,0,0,6.175,18.19a14.667,14.667,0,0,0,1.3-2.1,12.915,12.915,0,0,1-2.048-.978c.172-.125.34-.253.5-.378a14.265,14.265,0,0,0,12.142,0c.164.134.332.262.5.378a12.965,12.965,0,0,1-2.052.98,14.534,14.534,0,0,0,1.3,2.1A19.868,19.868,0,0,0,23.9,15.143h0A19.993,19.993,0,0,0,20.33,1.523ZM8.013,12.4A2.3,2.3,0,0,1,5.852,10,2.281,2.281,0,0,1,8.009,7.6,2.272,2.272,0,0,1,10.173,10,2.292,2.292,0,0,1,8.013,12.4Zm7.974,0a2.292,2.292,0,0,1-2.16-2.4,2.281,2.281,0,0,1,2.16-2.4A2.266,2.266,0,0,1,18.144,10,2.291,2.291,0,0,1,15.987,12.4Z" />
    </svg>
  )
}

export function LoginForm() {
  const params = useSearchParams()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(() => mapError(params.get('error')))

  async function continueWithDiscord() {
    setError(null)
    setBusy(true)
    try {
      const res = await fetch('/api/auth/discord/url')
      const data = await res.json()
      if (!res.ok || !data.url) {
        setError('Discord login is not available right now. Try again shortly.')
        setBusy(false)
        return
      }
      window.location.href = data.url
    } catch {
      setError('Discord login is not available right now. Try again shortly.')
      setBusy(false)
    }
  }

  return (
    <div className="apex-login-stage flex min-h-dvh items-center justify-center px-4 py-16">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 text-center">
          <Image
            src="/brand/apex-logo.png"
            alt="THE APEX"
            width={160}
            height={160}
            priority
            className="mx-auto h-28 w-28 object-contain drop-shadow-[0_0_28px_rgba(201,154,63,0.35)] sm:h-32 sm:w-32"
          />
          <h1 className="font-display mt-6 text-5xl text-[var(--apex-text)]">SIGN IN</h1>
          <p className="font-head mt-2 text-sm tracking-[0.18em] text-[var(--apex-gold)] uppercase">
            Apex Headquarters
          </p>
          <Text className="mt-3 text-[var(--apex-text-muted)]">
            Discord login only · staff roster enforced
          </Text>
        </div>

        <div className="apex-panel rounded-none p-6">
          {error && (
            <p
              className="mb-4 border border-[rgba(194,59,44,0.35)] bg-[rgba(194,59,44,0.12)] px-3 py-2 text-sm text-[#f0b4ad]"
              role="alert"
            >
              {error}
            </p>
          )}

          <Button
            type="button"
            className="apex-discord-btn w-full !rounded-none"
            disabled={busy}
            onClick={continueWithDiscord}
          >
            <DiscordIcon />
            {busy ? 'Redirecting…' : 'Continue with Discord'}
          </Button>
          <p className="mt-3 text-center text-xs text-[var(--apex-text-muted)]">
            Discord must be linked on theapex.gg and listed on the staff roster.
          </p>
        </div>

        <p className="mt-8 text-center text-xs tracking-wide text-[var(--apex-text-faint)] uppercase">
          play.theapex.gg · HQ staff only
        </p>
      </div>
    </div>
  )
}
