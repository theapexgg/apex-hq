import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Heading, Subheading } from '@/components/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { Text } from '@/components/text'
import { formatMoney, getStoreStatus } from '@/lib/tebex'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Store' }
export const dynamic = 'force-dynamic'

export default async function StorePage() {
  let store = await getStoreStatus()

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Store</Heading>
          <Text className="mt-2">
            {store.configured
              ? `Tebex${store.accountName ? ` · ${store.accountName}` : ''} · ${store.storeUrl}`
              : 'Connect Tebex with TEBEX_SECRET to pull live payments.'}
          </Text>
        </div>
        <div className="flex gap-3">
          <Button outline href="/api/store" target="_blank">
            Raw JSON
          </Button>
          <Button outline href={store.storeUrl} target="_blank">
            Open storefront
          </Button>
          <Button outline href="/webhook/tebex/webhook" target="_blank">
            Webhook endpoint
          </Button>
        </div>
      </div>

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
        <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-4 text-sm">
          <div className="font-medium text-amber-800 dark:text-amber-200">Webhook secret still needed</div>
          <p className="mt-1 text-amber-900/80 dark:text-amber-100/80">
            In Tebex → Developers → Webhooks → Endpoints, copy the <strong>webhook secret</strong> (not the
            plugin secret) into <code className="font-mono">TEBEX_WEBHOOK_SECRET</code> in{' '}
            <code className="font-mono">.env.local</code>. Endpoint URL:
          </p>
          <code className="mt-2 block font-mono text-xs">https://theapex.gg/webhook/tebex/webhook</code>
          <p className="mt-2 text-amber-900/80 dark:text-amber-100/80">
            Then click <strong>Validate</strong> on that endpoint. HQ also serves the same path locally for
            testing.
          </p>
        </div>
      )}

      {store.error && (
        <div className="mt-6 rounded-xl bg-pink-500/10 px-4 py-3 text-sm text-pink-700 dark:text-pink-300">
          {store.error}
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-4">
        <CardStat label="Revenue today" value={store.configured ? formatMoney(store.revenueToday, store.currency) : '—'} />
        <CardStat
          label="Recent payments total"
          value={store.configured ? formatMoney(store.revenuePeriod, store.currency) : '—'}
        />
        <CardStat label="Payments loaded" value={String(store.paymentCount)} />
        <CardStat label="Packages" value={String(store.packages.length)} />
      </div>

      <Subheading className="mt-10">Recent Tebex payments</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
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
              <TableCell colSpan={6} className="text-zinc-500">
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
                <TableCell className="text-zinc-500">{new Date(order.date).toLocaleString()}</TableCell>
                <TableCell>
                  <Badge color="lime">{order.status}</Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <Subheading className="mt-12">Packages</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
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
              <TableCell colSpan={5} className="text-zinc-500">
                No packages returned.
              </TableCell>
            </TableRow>
          ) : (
            store.packages.map((pkg) => (
              <TableRow key={pkg.id}>
                <TableCell className="font-mono text-sm">{pkg.id}</TableCell>
                <TableCell className="font-medium">{pkg.name}</TableCell>
                <TableCell className="text-zinc-500">{pkg.category ?? '—'}</TableCell>
                <TableCell>{pkg.price}</TableCell>
                <TableCell>
                  <Badge color={pkg.enabled ? 'lime' : 'zinc'}>{pkg.enabled ? 'enabled' : 'disabled'}</Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <Subheading className="mt-12">Webhook inbox</Subheading>
      <Text className="mt-2">
        Events received at <code className="font-mono">/webhook/tebex/webhook</code> (validation + payments).
      </Text>
      <ul className="mt-4 space-y-3">
        {store.recentWebhooks.length === 0 ? (
          <li className="rounded-xl bg-zinc-950/2.5 px-4 py-3 text-sm text-zinc-500 dark:bg-white/2.5">
            No webhooks received yet. Add the endpoint in Tebex and click Validate.
          </li>
        ) : (
          store.recentWebhooks.map((event) => (
            <li
              key={`${event.id}-${event.receivedAt}`}
              className="rounded-xl bg-zinc-950/2.5 px-4 py-3 dark:bg-white/2.5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge color={event.type.startsWith('payment') ? 'lime' : 'sky'}>{event.type}</Badge>
                <Badge color={event.signatureValid ? 'zinc' : 'amber'}>
                  {event.signatureValid ? 'sig ok' : 'sig unchecked'}
                </Badge>
                <span className="font-mono text-xs text-zinc-500">{event.id}</span>
              </div>
              <div className="mt-2 text-xs text-zinc-500">
                {new Date(event.receivedAt).toLocaleString()} · event date {event.date}
              </div>
            </li>
          ))
        )}
      </ul>
    </>
  )
}

function CardStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-zinc-950/2.5 px-4 py-3 dark:bg-white/2.5">
      <div className="text-sm/6 text-zinc-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
    </div>
  )
}
