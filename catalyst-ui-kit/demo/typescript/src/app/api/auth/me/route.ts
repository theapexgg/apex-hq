import { clearSessionCookie, getSessionUser, isStaffUser } from '@/lib/apex-auth'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  const user = await getSessionUser()
  if (!isStaffUser(user)) {
    clearSessionCookie()
    return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  }

  // Minimal identity only — never dump full upstream profile to the browser
  return NextResponse.json({
    ign: user?.ign ?? user?.username ?? null,
    discordId: user?.discordId ?? user?.discord_id ?? null,
    hqStaff: true,
  })
}
