import {
  appendWebhookEvent,
  computeTebexSignature,
  getRequestIp,
  isAllowedTebexIp,
  signaturesMatch,
} from '@/lib/tebex-webhooks'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

type TebexWebhookBody = {
  id?: string
  type?: string
  date?: string
  subject?: Record<string, unknown>
}

/**
 * Tebex webhook receiver.
 * Configure in Creator Panel as: https://theapex.gg/webhook/tebex/webhook
 * (or your HQ host with the same path)
 */
export async function POST(request: Request) {
  const ip = getRequestIp(request)
  if (!isAllowedTebexIp(ip)) {
    return new NextResponse('Not Found', { status: 404 })
  }

  const rawBody = await request.text()
  let body: TebexWebhookBody
  try {
    body = JSON.parse(rawBody) as TebexWebhookBody
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  // Validation handshake — no signature required by Tebex docs
  if (body.type === 'validation.webhook') {
    if (!body.id) {
      return NextResponse.json({ error: 'Missing validation id' }, { status: 400 })
    }
    await appendWebhookEvent({
      id: body.id,
      type: body.type,
      date: body.date ?? new Date().toISOString(),
      subject: body.subject ?? {},
      receivedAt: new Date().toISOString(),
      signatureValid: true,
    })
    return NextResponse.json({ id: body.id })
  }

  const secret = process.env.TEBEX_WEBHOOK_SECRET?.trim()
  const provided = request.headers.get('x-signature')
  let signatureValid = false

  if (secret) {
    const expected = computeTebexSignature(rawBody, secret)
    signatureValid = signaturesMatch(expected, provided)
    if (!signatureValid) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }
  } else if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'TEBEX_WEBHOOK_SECRET is not configured' },
      { status: 500 }
    )
  }

  await appendWebhookEvent({
    id: body.id ?? `anon-${Date.now()}`,
    type: body.type ?? 'unknown',
    date: body.date ?? new Date().toISOString(),
    subject: body.subject ?? {},
    receivedAt: new Date().toISOString(),
    signatureValid,
  })

  return NextResponse.json({ ok: true })
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    endpoint: '/webhook/tebex/webhook',
    hint: 'Configure this URL in Tebex Creator → Developers → Webhooks → Endpoints, then click Validate.',
  })
}
