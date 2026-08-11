import { APEX_API_BASE, HQ_SESSION_COOKIE, isLocalAuthBypass } from '@/lib/apex-auth'
import { isStaffUser, type StaffCandidate } from '@/lib/staff'
import { NextRequest, NextResponse } from 'next/server'

const PUBLIC_EXACT = new Set(['/login', '/favicon.ico'])

function isPublicPath(pathname: string) {
  if (PUBLIC_EXACT.has(pathname)) return true
  if (pathname.startsWith('/auth/')) return true
  if (pathname.startsWith('/_next/')) return true
  if (pathname === '/api/auth/discord/url') return true
  if (pathname === '/api/auth/discord') return true
  if (pathname === '/api/auth/logout') return true
  if (pathname.startsWith('/webhook/')) return true
  return false
}

function clearSession(res: NextResponse) {
  res.cookies.set(HQ_SESSION_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  })
  return res
}

function denyPage(request: NextRequest, reason: 'login' | 'forbidden') {
  const url = new URL('/login', request.url)
  if (reason === 'forbidden') url.searchParams.set('error', 'forbidden')
  else url.searchParams.set('next', request.nextUrl.pathname)
  return clearSession(NextResponse.redirect(url))
}

function denyApi(status: number, error: string) {
  return clearSession(NextResponse.json({ error }, { status }))
}

async function verifyStaffFromCookie(jarEncoded: string): Promise<StaffCandidate | null> {
  let jar: string
  try {
    jar = decodeURIComponent(jarEncoded)
  } catch {
    return null
  }

  try {
    const res = await fetch(`${APEX_API_BASE}/api/me`, {
      headers: { Accept: 'application/json', Cookie: jar },
      cache: 'no-store',
    })
    if (!res.ok) return null
    return (await res.json()) as StaffCandidate
  } catch {
    return null
  }
}

function passThrough(request: NextRequest, pathname: string, cacheControl?: string) {
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-hq-path', pathname)
  const res = NextResponse.next({
    request: { headers: requestHeaders },
  })
  res.headers.set('X-Frame-Options', 'DENY')
  res.headers.set('X-Content-Type-Options', 'nosniff')
  res.headers.set('Referrer-Policy', 'no-referrer')
  if (cacheControl) res.headers.set('Cache-Control', cacheControl)
  return res
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const method = request.method.toUpperCase()

  // Local next dev — skip Discord/session gate
  if (isLocalAuthBypass()) {
    if (pathname === '/login' || pathname.startsWith('/auth/')) {
      return NextResponse.redirect(new URL('/', request.url))
    }
    return passThrough(request, pathname, 'no-store')
  }

  // Only POST is public for discord code exchange / password login
  if (pathname === '/api/auth/discord' && method !== 'POST' && method !== 'OPTIONS') {
    return denyApi(404, 'not_found')
  }
  if (pathname === '/api/auth/password/login' && method !== 'POST' && method !== 'OPTIONS') {
    return denyApi(404, 'not_found')
  }
  if (pathname === '/api/auth/discord/url' && method !== 'GET' && method !== 'OPTIONS') {
    return denyApi(404, 'not_found')
  }

  if (isPublicPath(pathname)) {
    return passThrough(request, pathname)
  }

  // Everything else requires a verified staff session
  const isApi = pathname.startsWith('/api/')
  const session = request.cookies.get(HQ_SESSION_COOKIE)?.value
  if (!session) {
    return isApi ? denyApi(401, 'unauthorized') : denyPage(request, 'login')
  }

  const user = await verifyStaffFromCookie(session)
  if (!isStaffUser(user)) {
    return isApi ? denyApi(403, 'forbidden') : denyPage(request, 'forbidden')
  }

  return passThrough(request, pathname, 'no-store')
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp)$).*)'],
}
