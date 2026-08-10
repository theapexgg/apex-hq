import { Suspense } from 'react'
import DiscordCallbackPage from './callback-client'

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center text-sm text-zinc-500">Completing Discord login…</div>
      }
    >
      <DiscordCallbackPage />
    </Suspense>
  )
}
