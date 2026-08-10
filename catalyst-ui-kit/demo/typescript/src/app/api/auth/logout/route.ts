import { apexFetch, clearSessionCookie, HQ_SESSION_COOKIE, readSessionJar } from '@/lib/apex-auth'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function POST() {
  const jar = await readSessionJar()
  if (jar) {
    try {
      await apexFetch('/api/auth/logout', { method: 'POST', cookieJar: jar })
    } catch {
      // ignore upstream
    }
  }
  clearSessionCookie()
  cookies().delete(HQ_SESSION_COOKIE)
  return NextResponse.json({ ok: true })
}
