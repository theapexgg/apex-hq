import { APEX_STORE_URL } from '@/lib/config'
import { listWebhookEvents } from '@/lib/tebex-webhooks'

export type TebexPayment = {
  id: string
  amount: string
  currency: string
  status: string
  date: string
  player: string
  email?: string
  packages: string[]
}

export type TebexPackage = {
  id: number
  name: string
  price: string
  category?: string
  enabled: boolean
}

export type StoreStatus = {
  configured: boolean
  storeUrl: string
  accountName?: string
  domain?: string
  currency?: string
  onlineMode?: boolean
  payments: TebexPayment[]
  packages: TebexPackage[]
  revenueToday: number
  revenuePeriod: number
  paymentCount: number
  projectId?: string
  publicTokenConfigured: boolean
  privateKeyConfigured: boolean
  webhookSecretConfigured: boolean
  recentWebhooks: Awaited<ReturnType<typeof listWebhookEvents>>
  retrievedAt: string
  error?: string
  hint?: string
}

type TebexInformation = {
  account?: {
    id?: number
    domain?: string
    name?: string
    currency?: { iso_4217?: string; symbol?: string }
    online_mode?: boolean
  }
}

type TebexPaymentRow = {
  id?: number | string
  amount?: string | number
  currency?: string | { iso_4217?: string }
  status?: string
  date?: string
  email?: string
  player?: { name?: string; uuid?: string }
  packages?: { name?: string }[]
}

type TebexPackageRow = {
  id?: number
  name?: string
  price?: string | number
  disabled?: boolean
  category?: { name?: string }
}

function money(amount: number, currency = 'USD') {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
  } catch {
    return `$${amount.toFixed(2)}`
  }
}

function parseAmount(value: string | number | undefined) {
  if (typeof value === 'number') return value
  if (!value) return 0
  const n = Number(String(value).replace(/[^0-9.-]/g, ''))
  return Number.isFinite(n) ? n : 0
}

function isSameUtcDay(iso: string, now = new Date()) {
  const d = new Date(iso)
  return (
    d.getUTCFullYear() === now.getUTCFullYear() &&
    d.getUTCMonth() === now.getUTCMonth() &&
    d.getUTCDate() === now.getUTCDate()
  )
}

async function tebexFetch(path: string, secret: string) {
  return fetch(`https://plugin.tebex.io${path}`, {
    headers: {
      'X-Tebex-Secret': secret,
      Accept: 'application/json',
    },
    cache: 'no-store',
  })
}

export async function getStoreStatus(): Promise<StoreStatus> {
  const secret = process.env.TEBEX_SECRET?.trim()
  const storeUrl = APEX_STORE_URL
  const recentWebhooks = await listWebhookEvents(12)
  const publicTokenConfigured = Boolean(process.env.TEBEX_PUBLIC_TOKEN?.trim())
  const privateKeyConfigured = Boolean(process.env.TEBEX_PRIVATE_KEY?.trim())
  const webhookSecretConfigured = Boolean(process.env.TEBEX_WEBHOOK_SECRET?.trim())
  const projectId = process.env.TEBEX_PROJECT_ID?.trim()

  if (!secret) {
    return {
      configured: false,
      storeUrl,
      payments: [],
      packages: [],
      revenueToday: 0,
      revenuePeriod: 0,
      paymentCount: 0,
      projectId,
      publicTokenConfigured,
      privateKeyConfigured,
      webhookSecretConfigured,
      recentWebhooks,
      retrievedAt: new Date().toISOString(),
      hint: 'Set TEBEX_SECRET in .env.local (Tebex Creator Panel → game server → secret key).',
    }
  }

  try {
    const [infoRes, paymentsRes, packagesRes] = await Promise.all([
      tebexFetch('/information', secret),
      tebexFetch('/payments?limit=25', secret),
      tebexFetch('/packages', secret),
    ])

    if (!infoRes.ok) {
      return {
        configured: true,
        storeUrl,
        payments: [],
        packages: [],
        revenueToday: 0,
        revenuePeriod: 0,
        paymentCount: 0,
        projectId,
        publicTokenConfigured,
        privateKeyConfigured,
        webhookSecretConfigured,
        recentWebhooks,
        retrievedAt: new Date().toISOString(),
        error: `Tebex information HTTP ${infoRes.status} — check TEBEX_SECRET`,
      }
    }

    const info = (await infoRes.json()) as TebexInformation
    const currency = info.account?.currency?.iso_4217 ?? 'USD'
    const domain = info.account?.domain
    const resolvedStoreUrl = domain ? (domain.startsWith('http') ? domain : `https://${domain}`) : storeUrl

    let payments: TebexPayment[] = []
    if (paymentsRes.ok) {
      const rows = (await paymentsRes.json()) as TebexPaymentRow[]
      payments = (Array.isArray(rows) ? rows : []).map((row) => {
        const amountNumber = parseAmount(row.amount)
        const currencyCode =
          typeof row.currency === 'string' ? row.currency : row.currency?.iso_4217 ?? currency
        return {
          id: String(row.id ?? 'unknown'),
          amount: money(amountNumber, currencyCode),
          currency: currencyCode,
          status: row.status ?? 'Complete',
          date: row.date ?? new Date().toISOString(),
          player: row.player?.name ?? 'Unknown',
          email: row.email,
          packages: (row.packages ?? []).map((p) => p.name ?? 'Package').filter(Boolean),
        }
      })
    }

    let packages: TebexPackage[] = []
    if (packagesRes.ok) {
      const rows = (await packagesRes.json()) as TebexPackageRow[]
      packages = (Array.isArray(rows) ? rows : []).map((row) => ({
        id: row.id ?? 0,
        name: row.name ?? 'Package',
        price: money(parseAmount(row.price), currency),
        category: row.category?.name,
        enabled: !row.disabled,
      }))
    }

    const revenuePeriod = payments.reduce((sum, p) => sum + parseAmount(p.amount), 0)
    const revenueToday = payments
      .filter((p) => isSameUtcDay(p.date))
      .reduce((sum, p) => sum + parseAmount(p.amount), 0)

    return {
      configured: true,
      storeUrl: resolvedStoreUrl,
      accountName: info.account?.name,
      domain,
      currency,
      onlineMode: info.account?.online_mode,
      payments,
      packages,
      revenueToday,
      revenuePeriod,
      paymentCount: payments.length,
      projectId,
      publicTokenConfigured,
      privateKeyConfigured,
      webhookSecretConfigured,
      recentWebhooks,
      retrievedAt: new Date().toISOString(),
      error: paymentsRes.ok ? undefined : `Payments HTTP ${paymentsRes.status}`,
    }
  } catch (error) {
    return {
      configured: true,
      storeUrl,
      payments: [],
      packages: [],
      revenueToday: 0,
      revenuePeriod: 0,
      paymentCount: 0,
      projectId,
      publicTokenConfigured,
      privateKeyConfigured,
      webhookSecretConfigured,
      recentWebhooks,
      retrievedAt: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Unknown Tebex error',
    }
  }
}

export function formatMoney(amount: number, currency = 'EUR') {
  return money(amount, currency)
}

/** @deprecated prefer formatMoney with store currency */
export function formatUsd(amount: number) {
  return money(amount, 'EUR')
}
