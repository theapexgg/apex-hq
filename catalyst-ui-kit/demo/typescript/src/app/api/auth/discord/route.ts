import { apexFetch, establishStaffSession } from '@/lib/apex-auth'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

/** POST /api/auth/discord — exchange Discord OAuth code (staff only) */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { code?: string } | null
  if (!body?.code) {
    return NextResponse.json({ error: 'missing_discord_code' }, { status: 400 })
  }

  const { res, data, jar } = await apexFetch('/api/auth/discord', {
    method: 'POST',
    body: { code: body.code },
  })

  if (!res.ok) {
    return NextResponse.json(data ?? { error: 'discord_login_failed' }, { status: res.status })
  }

  const session = await establishStaffSession(
    jar,
    typeof data === 'object' && data ? (data as object) : undefined
  )

  if (!session.ok) {
    return NextResponse.json(
      { error: 'forbidden', message: 'Staff only. This Discord account cannot access Headquarters.' },
      { status: 403 }
    )
  }

  return NextResponse.json({
    ok: true,
    ign: session.user.ign ?? null,
  })
}
