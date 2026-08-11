import { cookies } from 'next/headers'
import { isStaffUser, type StaffCandidate } from '@/lib/staff'

export const APEX_API_BASE = (process.env.APEX_API_BASE ?? 'https://api.theapex.gg').replace(/\/$/, '')
export const HQ_SESSION_COOKIE = 'hq_apex_session'

export type ApexUser = StaffCandidate & {
  uuid?: string
  discordUsername?: string
  [key: string]: unknown
}

/** Local `next dev` only — never active in production builds. */
export function isLocalAuthBypass() {
  if (process.env.NODE_ENV === 'production') return false
  if (process.env.HQ_AUTH_BYPASS === '0') return false
  return true
}

export function localDevUser(): ApexUser {
  return {
    ign: 'MIXTRAY',
    username: 'MIXTRAY',
    name: 'Local Dev',
    role: 'Owner',
    staff: true,
    isStaff: true,
    discordUsername: 'local-dev',
    uuid: 'local-dev-bypass',
  }
}

export function getHqOrigin(request?: Request) {
  if (process.env.HQ_PUBLIC_URL) return process.env.HQ_PUBLIC_URL.replace(/\/$/, '')
  if (request) {
    const proto = request.headers.get('x-forwarded-proto') ?? 'http'
    const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
    if (host) return `${proto}://${host}`
  }
  return 'http://localhost:3000'
}

function collectSetCookies(res: Response): string[] {
  const anyHeaders = res.headers as Headers & { getSetCookie?: () => string[] }
  if (typeof anyHeaders.getSetCookie === 'function') {
    return anyHeaders.getSetCookie()
  }
  const single = res.headers.get('set-cookie')
  return single ? [single] : []
}

/** Compress Apex Set-Cookie headers into a single HQ cookie value (name=value pairs). */
export function jarFromSetCookie(setCookies: string[]) {
  return setCookies
    .map((line) => line.split(';')[0]?.trim())
    .filter(Boolean)
    .join('; ')
}

export async function apexFetch(
  path: string,
  init: {
    method?: string
    body?: unknown
    cookieJar?: string | null
    searchParams?: Record<string, string>
  } = {}
) {
  const url = new URL(`${APEX_API_BASE}${path}`)
  if (init.searchParams) {
    for (const [k, v] of Object.entries(init.searchParams)) url.searchParams.set(k, v)
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
  }
  if (init.body !== undefined) headers['Content-Type'] = 'application/json'
  if (init.cookieJar) headers.Cookie = init.cookieJar

  const res = await fetch(url, {
    method: init.method ?? (init.body !== undefined ? 'POST' : 'GET'),
    headers,
    body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
    cache: 'no-store',
  })

  const jar = jarFromSetCookie(collectSetCookies(res))
  let data: unknown = null
  const text = await res.text()
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = { raw: text }
    }
  }

  return { res, data, jar: jar || null }
}

export async function readSessionJar() {
  const jar = cookies().get(HQ_SESSION_COOKIE)?.value
  return jar ? decodeURIComponent(jar) : null
}

export function clearSessionCookie() {
  cookies().delete(HQ_SESSION_COOKIE)
}

export function writeSessionCookie(jar: string) {
  cookies().set(HQ_SESSION_COOKIE, encodeURIComponent(jar), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // short-lived HQ session
  })
}

export async function getUserFromJar(jar: string | null): Promise<ApexUser | null> {
  if (!jar) return null
  try {
    const { res, data } = await apexFetch('/api/me', { cookieJar: jar })
    if (!res.ok || !data || typeof data !== 'object') return null
    return data as ApexUser
  } catch {
    return null
  }
}

export async function getSessionUser(): Promise<ApexUser | null> {
  if (isLocalAuthBypass()) return localDevUser()
  return getUserFromJar(await readSessionJar())
}

export { isStaffUser }

/** Establish HQ session only for verified staff. Revokes otherwise. */
export async function establishStaffSession(jar: string | null, fallbackIdentity?: StaffCandidate) {
  if (isLocalAuthBypass()) {
    return { ok: true as const, user: localDevUser() }
  }

  if (!jar) {
    return { ok: false as const, status: 401 as const, error: 'no_session' }
  }

  const user = (await getUserFromJar(jar)) ?? fallbackIdentity ?? null
  if (!isStaffUser(user)) {
    return { ok: false as const, status: 403 as const, error: 'forbidden', user }
  }

  writeSessionCookie(jar)
  return { ok: true as const, user: user as ApexUser }
}

export async function requireStaffUser(): Promise<ApexUser> {
  if (isLocalAuthBypass()) return localDevUser()

  const { redirect } = await import('next/navigation')
  const user = await getSessionUser()
  if (!isStaffUser(user)) {
    clearSessionCookie()
    redirect('/login?error=forbidden')
  }
  return user as ApexUser
}
