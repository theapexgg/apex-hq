import { createHash, createHmac, timingSafeEqual } from 'crypto'
import { promises as fs } from 'fs'
import path from 'path'

export const TEBEX_WEBHOOK_IPS = new Set(['18.209.80.3', '54.87.231.232'])

export type TebexWebhookEvent = {
  id: string
  type: string
  date: string
  subject: Record<string, unknown>
  receivedAt: string
  signatureValid: boolean
}

function dataDir() {
  return path.join(process.cwd(), '.data')
}

function eventsFile() {
  return path.join(dataDir(), 'tebex-webhooks.json')
}

export function computeTebexSignature(rawBody: string, secret: string) {
  const bodyHash = createHash('sha256').update(rawBody, 'utf8').digest('hex')
  return createHmac('sha256', secret).update(bodyHash).digest('hex')
}

export function signaturesMatch(expected: string, provided: string | null) {
  if (!provided) return false
  const a = Buffer.from(expected)
  const b = Buffer.from(provided)
  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}

export function getRequestIp(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0]?.trim() ?? null
  const realIp = request.headers.get('x-real-ip')
  if (realIp) return realIp.trim()
  return null
}

export function isAllowedTebexIp(ip: string | null) {
  if (process.env.TEBEX_WEBHOOK_SKIP_IP_CHECK === '1') return true
  if (!ip) return false
  return TEBEX_WEBHOOK_IPS.has(ip)
}

export async function appendWebhookEvent(event: TebexWebhookEvent) {
  await fs.mkdir(dataDir(), { recursive: true })
  let existing: TebexWebhookEvent[] = []
  try {
    const raw = await fs.readFile(eventsFile(), 'utf8')
    existing = JSON.parse(raw) as TebexWebhookEvent[]
  } catch {
    existing = []
  }
  const next = [event, ...existing].slice(0, 200)
  await fs.writeFile(eventsFile(), JSON.stringify(next, null, 2), 'utf8')
  return next
}

export async function listWebhookEvents(limit = 50) {
  try {
    const raw = await fs.readFile(eventsFile(), 'utf8')
    const events = JSON.parse(raw) as TebexWebhookEvent[]
    return events.slice(0, limit)
  } catch {
    return []
  }
}
