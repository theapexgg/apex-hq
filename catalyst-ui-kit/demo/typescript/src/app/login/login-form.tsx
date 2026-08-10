'use client'

import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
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

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M20.33,1.523A19.849,19.849,0,0,0,15.379,0a13.6,13.6,0,0,0-.634,1.289,18.439,18.439,0,0,0-5.5,0A13.661,13.661,0,0,0,8.615,0,19.989,19.989,0,0,0,3.66,1.527,20,20,0,0,0,.1,15.141h0A19.958,19.958,0,0,0,6.175,18.19a14.667,14.667,0,0,0,1.3-2.1,12.915,12.915,0,0,1-2.048-.978c.172-.125.34-.253.5-.378a14.265,14.265,0,0,0,12.142,0c.164.134.332.262.5.378a12.965,12.965,0,0,1-2.052.98,14.534,14.534,0,0,0,1.3,2.1A19.868,19.868,0,0,0,23.9,15.143h0A19.993,19.993,0,0,0,20.33,1.523ZM8.013,12.4A2.3,2.3,0,0,1,5.852,10,2.281,2.281,0,0,1,8.009,7.6,2.272,2.272,0,0,1,10.173,10,2.292,2.292,0,0,1,8.013,12.4Zm7.974,0a2.292,2.292,0,0,1-2.16-2.4,2.281,2.281,0,0,1,2.16-2.4A2.266,2.266,0,0,1,18.144,10,2.291,2.291,0,0,1,15.987,12.4Z" />
    </svg>
  )
}

export function LoginForm() {
  const params = useSearchParams()
  const reduceMotion = useReducedMotion()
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

  const enter = reduceMotion
    ? { opacity: 1, y: 0, scale: 1 }
    : undefined

  return (
    <div className="apex-login-stage">
      <div className="apex-login-aurora" aria-hidden="true" />
      <div className="apex-login-grid" aria-hidden="true" />
      <div className="apex-login-vignette" aria-hidden="true" />

      <main className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-6 py-16 sm:px-8">
        <motion.div
          className="flex w-full max-w-xl flex-col items-center text-center"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="apex-login-logo"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.86, y: 18 }}
            animate={enter ?? { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/brand/apex-logo.png"
              alt="THE APEX"
              width={420}
              height={420}
              priority
              className="h-44 w-44 object-contain sm:h-56 sm:w-56 md:h-64 md:w-64"
            />
          </motion.div>

          <motion.h1
            className="font-display mt-8 text-[clamp(4.5rem,14vw,8.5rem)] leading-[0.85] text-[var(--apex-text)]"
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={enter ?? { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            THE APEX
          </motion.h1>

          <motion.p
            className="font-head mt-4 text-sm tracking-[0.42em] text-[var(--apex-gold-bright)] uppercase sm:text-base"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={enter ?? { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            Headquarters
          </motion.p>

          <motion.p
            className="mt-5 max-w-md text-base text-[var(--apex-text-muted)] sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={enter ?? { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Staff access for the APEX Network.
          </motion.p>

          <motion.div
            className="mt-12 w-full max-w-md"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={enter ?? { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {error && (
              <p className="apex-login-error mb-5" role="alert">
                {error}
              </p>
            )}

            <button
              type="button"
              className="apex-login-cta"
              disabled={busy}
              onClick={continueWithDiscord}
            >
              <span className="apex-login-cta-shine" aria-hidden="true" />
              <DiscordIcon className="relative z-10 shrink-0" />
              <span className="relative z-10">{busy ? 'Redirecting…' : 'Continue with Discord'}</span>
            </button>

            <p className="mt-5 text-sm text-[var(--apex-text-faint)]">
              Discord must be linked on theapex.gg · roster enforced
            </p>
          </motion.div>
        </motion.div>

        <p className="absolute inset-x-0 bottom-6 text-center text-[0.7rem] tracking-[0.28em] text-[var(--apex-text-faint)] uppercase">
          play.theapex.gg
        </p>
      </main>
    </div>
  )
}
