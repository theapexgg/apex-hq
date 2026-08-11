import { getHqNotifications } from '@/data'
import { listWebhookEvents } from '@/lib/tebex-webhooks'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  const [mock, webhooks] = await Promise.all([getHqNotifications(), listWebhookEvents(12)])

  const tebexFromWebhooks = webhooks.map((event, i) => {
    const subject = event.subject as Record<string, unknown>
    const username =
      (subject?.username as string) ||
      (subject?.player as string) ||
      (typeof subject?.customer === 'object' && subject.customer
        ? ((subject.customer as { username?: string }).username ?? '')
        : '') ||
      'Tebex'
    return {
      id: `tebex-${event.id}-${i}`,
      kind: 'tebex' as const,
      title: event.type,
      body: username ? `${username} · ${event.type}` : event.type,
      href: '/store',
      createdAt: relativeTime(event.receivedAt),
      read: i > 2,
    }
  })

  const merged = [...tebexFromWebhooks, ...mock]
    .filter((n, idx, arr) => arr.findIndex((x) => x.id === n.id) === idx)
    .slice(0, 20)

  return NextResponse.json({ notifications: merged })
}

function relativeTime(iso: string) {
  const then = new Date(iso).getTime()
  if (Number.isNaN(then)) return iso
  const diff = Math.max(0, Date.now() - then)
  const mins = Math.floor(diff / 60_000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}
