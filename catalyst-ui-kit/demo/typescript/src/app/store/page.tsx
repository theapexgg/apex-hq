import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { PageHeader, SectionHeader, StatCard, Surface } from '@/components/page-header'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { getHqNotifications } from '@/data'
import { formatMoney, getStoreStatus } from '@/lib/tebex'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Store' }
export const dynamic = 'force-dynamic'

export default async function StorePage() {
  let [store, notifications] = await Promise.all([getStoreStatus(), getHqNotifications()])
  let tebexNotifs = [
    ...store.recentWebhooks.map((event, i) => ({
      id: `wh-${event.id}-${i}`,
      title: event.type,
      body: `Received ${new Date(event.receivedAt).toLocaleString()}`,
      badge: event.type.startsWith('payment') ? ('lime' as const) : ('sky' as const),
    })),
    ...notifications
      .filter((n) => n.kind === 'tebex')
      .map((n) => ({
        id: n.id,
        title: n.title,
        body: `${n.body} · ${n.createdAt}`,
        badge: 'amber' as const,
      })),
  ]

  return (
    <>
      <PageHeader
        eyebrow="Commerce"
        title="Store"
        description={
          store.configured
            ? `Tebex${store.accountName ? ` · ${store.accountName}` : ''} · ${store.storeUrl}`
            : 'Connect Tebex with TEBEX_SECRET to pull live payments.'
        }
        actions={
          <>
            <Button outline href="/api/store" target="_blank">
              Raw JSON
            </Button>
            <Button outline href={store.storeUrl} target="_blank">
              Open storefront
            </Button>
            <Button outline href="/webhook/tebex/webhook" target="_blank">
              Webhook endpoint
            </Button>
          </>
        }
      />

      <div className="mt-6 flex flex-wrap gap-2">
        <Badge color={store.configured && !store.error ? 'lime' : 'zinc'}>
          Plugin API {store.configured && !store.error ? 'live' : 'offline'}
        </Badge>
        <Badge color={store.privateKeyConfigured ? 'sky' : 'zinc'}>
          Checkout private key {store.privateKeyConfigured ? 'set' : 'missing'}
        </Badge>
        <Badge color={store.publicTokenConfigured ? 'sky' : 'zinc'}>
          Public token {store.publicTokenConfigured ? 'set' : 'missing'}
        </Badge>
        <Badge color={store.webhookSecretConfigured ? 'amber' : 'zinc'}>
          Webhook secret {store.webhookSecretConfigured ? 'set' : 'paste into .env.local'}
        </Badge>
        {store.projectId && <Badge color="zinc">Project {store.projectId}</Badge>}
      </div>

      {!store.webhookSecretConfigured && (
        <div className="mt-6 rounded-xl border border-[var(--apex-line-strong)] bg-[rgba(201,154,63,0.1)] px-4 py-4 text-sm">
          <div className="font-medium text-[var(--apex-gold-bright)]">Webhook secret still needed</div>
          <p className="mt-1 text-[var(--apex-text-muted)]">
            In Tebex → Developers → Webhooks → Endpoints, copy the <strong>webhook secret</strong> (not the
            plugin secret) into <code className="font-mono">TEBEX_WEBHOOK_SECRET</code> in{' '}
            <code className="font-mono">.env.local</code>. Endpoint URL:
          </p>
          <code className="mt-2 block font-mono text-xs text-[var(--apex-text)]">
            https://theapex.gg/webhook/tebex/webhook
          </code>
          <p className="mt-2 text-[var(--apex-text-muted)]">
            Then click <strong>Validate</strong> on that endpoint. HQ also serves the same path locally for
            testing.
          </p>
        </div>
      )}

      {store.error && (
        <div className="mt-6 rounded-xl border border-pink-500/30 bg-pink-500/10 px-4 py-3 text-sm text-pink-300">
          {store.error}
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-4">
        <StatCard
          label="Revenue today"
          value={store.configured ? formatMoney(store.revenueToday, store.currency) : '—'}
          accent
        />
        <StatCard
          label="Recent payments total"
          value={store.configured ? formatMoney(store.revenuePeriod, store.currency) : '—'}
        />
        <StatCard label="Payments loaded" value={String(store.paymentCount)} />
        <StatCard label="Packages" value={String(store.packages.length)} />
      </div>

      <section className="apex-section mt-10">
        <SectionHeader
          title="Notifications"
          description="Live feed from Tebex webhooks plus HQ store events. Configure the endpoint and secret to receive every payment."
        />
        <ul className="space-y-2">
          {tebexNotifs.length === 0 ? (
            <li className="apex-panel rounded-xl px-4 py-3 text-sm text-[var(--apex-text-muted)]">
              No store notifications yet. Validate the Tebex webhook to start the feed.
            </li>
          ) : (
            tebexNotifs.slice(0, 12).map((n) => (
              <li key={n.id} className="apex-panel flex flex-wrap items-center gap-3 rounded-xl px-4 py-3">
                <Badge color={n.badge}>{n.title}</Badge>
                <span className="text-sm text-[var(--apex-text-muted)]">{n.body}</span>
              </li>
            ))
          )}
        </ul>
      </section>

      <section className="apex-section mt-10">
        <SectionHeader title="Recent Tebex payments" />
        <Surface padded={false} className="overflow-hidden">
          <Table className="[--gutter:--spacing(5)] lg:[--gutter:--spacing(5)]">
            <TableHead>
              <TableRow>
                <TableHeader>Order</TableHeader>
                <TableHeader>Player</TableHeader>
                <TableHeader>Product</TableHeader>
                <TableHeader>Amount</TableHeader>
                <TableHeader>Date</TableHeader>
                <TableHeader>Status</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {store.payments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-[var(--apex-text-muted)]">
                    No payments returned yet.
                  </TableCell>
                </TableRow>
              ) : (
                store.payments.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono text-sm">{order.id}</TableCell>
                    <TableCell className="font-medium">{order.player}</TableCell>
                    <TableCell>{order.packages.join(', ') || '—'}</TableCell>
                    <TableCell>{order.amount}</TableCell>
                    <TableCell className="text-[var(--apex-text-muted)]">
                      {new Date(order.date).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge color="lime">{order.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Surface>
      </section>

      <section className="apex-section mt-12">
        <SectionHeader title="Packages" />
        <Surface padded={false} className="overflow-hidden">
          <Table className="[--gutter:--spacing(5)] lg:[--gutter:--spacing(5)]">
            <TableHead>
              <TableRow>
                <TableHeader>ID</TableHeader>
                <TableHeader>Name</TableHeader>
                <TableHeader>Category</TableHeader>
                <TableHeader>Price</TableHeader>
                <TableHeader>Status</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {store.packages.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-[var(--apex-text-muted)]">
                    No packages returned.
                  </TableCell>
                </TableRow>
              ) : (
                store.packages.map((pkg) => (
                  <TableRow key={pkg.id}>
                    <TableCell className="font-mono text-sm">{pkg.id}</TableCell>
                    <TableCell className="font-medium">{pkg.name}</TableCell>
                    <TableCell className="text-[var(--apex-text-muted)]">{pkg.category ?? '—'}</TableCell>
                    <TableCell>{pkg.price}</TableCell>
                    <TableCell>
                      <Badge color={pkg.enabled ? 'lime' : 'zinc'}>{pkg.enabled ? 'enabled' : 'disabled'}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Surface>
      </section>

      <section className="apex-section mt-12">
        <SectionHeader
          title="Webhook inbox"
          description={
            <>
              Events received at <code className="font-mono">/webhook/tebex/webhook</code> (validation + payments).
            </>
          }
        />
        <ul className="space-y-3">
          {store.recentWebhooks.length === 0 ? (
            <li className="apex-panel rounded-xl px-4 py-3 text-sm text-[var(--apex-text-muted)]">
              No webhooks received yet. Add the endpoint in Tebex and click Validate.
            </li>
          ) : (
            store.recentWebhooks.map((event) => (
              <li key={`${event.id}-${event.receivedAt}`} className="apex-panel rounded-xl px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge color={event.type.startsWith('payment') ? 'lime' : 'sky'}>{event.type}</Badge>
                  <Badge color={event.signatureValid ? 'zinc' : 'amber'}>
                    {event.signatureValid ? 'sig ok' : 'sig unchecked'}
                  </Badge>
                  <span className="font-mono text-xs text-[var(--apex-text-faint)]">{event.id}</span>
                </div>
                <div className="mt-2 text-xs text-[var(--apex-text-faint)]">
                  {new Date(event.receivedAt).toLocaleString()} · event date {event.date}
                </div>
              </li>
            ))
          )}
        </ul>
      </section>
    </>
  )
}
