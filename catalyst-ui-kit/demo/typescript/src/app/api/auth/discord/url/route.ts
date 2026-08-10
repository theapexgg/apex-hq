import { APEX_API_BASE, apexFetch, getHqOrigin } from '@/lib/apex-auth'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const origin = getHqOrigin(request)
  const callback = `${origin}/auth/discord/callback`

  const primary = await apexFetch('/api/auth/discord/url', {
    searchParams: { redirect_uri: callback },
  })

  let payload = primary.data
  let ok = primary.res.ok

  if (!ok) {
    const retry = await apexFetch('/api/auth/discord/url')
    payload = retry.data
    ok = retry.res.ok
  }

  if (!ok) {
    return NextResponse.json(
      { error: 'discord_url_unavailable', detail: payload, api: APEX_API_BASE },
      { status: 502 }
    )
  }

  const url = typeof (payload as { url?: string })?.url === 'string' ? (payload as { url: string }).url : null
  if (!url) return NextResponse.json({ error: 'discord_url_missing', detail: payload }, { status: 502 })

  try {
    const u = new URL(url)
    if (u.searchParams.has('redirect_uri')) u.searchParams.set('redirect_uri', callback)
    return NextResponse.json({ url: u.toString() })
  } catch {
    return NextResponse.json({ url })
  }
}
