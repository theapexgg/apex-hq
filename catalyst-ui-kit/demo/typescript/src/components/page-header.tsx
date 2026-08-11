import { Heading, Subheading } from '@/components/heading'
import { Text } from '@/components/text'
import clsx from 'clsx'
import type React from 'react'

export function PageHeader({
  title,
  description,
  eyebrow = 'APEX HQ',
  actions,
  className,
}: {
  title: string
  description?: string
  eyebrow?: string
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={clsx(
        'flex flex-wrap items-end justify-between gap-4 border-b border-[var(--apex-line)] pb-6',
        className
      )}
    >
      <div className="min-w-0">
        {eyebrow ? (
          <div className="font-head text-xs uppercase tracking-[0.18em] text-[var(--apex-gold)]">{eyebrow}</div>
        ) : null}
        <Heading className="mt-1.5 !text-[var(--apex-text)]">{title}</Heading>
        {description ? (
          <Text className="mt-2 max-w-2xl text-[var(--apex-text-muted)]">{description}</Text>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </div>
  )
}

export function SectionHeader({
  title,
  description,
  actions,
  className,
}: {
  title: string
  description?: React.ReactNode
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <div className={clsx('flex flex-wrap items-end justify-between gap-3', className)}>
      <div className="min-w-0">
        <Subheading className="!text-[var(--apex-text)]">{title}</Subheading>
        {description ? (
          <div className="mt-1 text-sm text-[var(--apex-text-muted)]">{description}</div>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  )
}

export function StatCard({
  label,
  value,
  hint,
  accent,
}: {
  label: string
  value: string
  hint?: string
  accent?: boolean
}) {
  return (
    <div
      className={clsx(
        'apex-panel rounded-xl px-4 py-4 transition-colors',
        accent && 'ring-1 ring-[var(--apex-line-strong)] shadow-[0_0_0_1px_rgba(201,154,63,0.12)]'
      )}
    >
      <div className="font-head text-xs uppercase tracking-[0.14em] text-[var(--apex-text-muted)]">{label}</div>
      <div className="mt-2 font-display text-3xl tracking-wide text-[var(--apex-text)]">{value}</div>
      {hint ? <div className="mt-1.5 text-xs text-[var(--apex-text-faint)]">{hint}</div> : null}
    </div>
  )
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="apex-panel flex flex-col items-start gap-2 rounded-xl px-5 py-10">
      <div className="font-head text-sm uppercase tracking-[0.14em] text-[var(--apex-gold)]">{title}</div>
      <p className="max-w-md text-sm text-[var(--apex-text-muted)]">{body}</p>
    </div>
  )
}

export function Surface({
  children,
  className,
  padded = true,
}: {
  children: React.ReactNode
  className?: string
  padded?: boolean
}) {
  return (
    <div className={clsx('apex-surface rounded-xl', padded && 'p-5', className)}>{children}</div>
  )
}

export function FilterBar({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx('apex-toolbar', className)}>{children}</div>
}

export function SplitPane({
  list,
  detail,
  className,
}: {
  list: React.ReactNode
  detail: React.ReactNode
  className?: string
}) {
  return (
    <div className={clsx('grid gap-5 xl:grid-cols-5', className)}>
      <div className="apex-split-list overflow-hidden rounded-xl xl:col-span-2">{list}</div>
      <div className="apex-split-detail overflow-hidden rounded-xl xl:col-span-3">{detail}</div>
    </div>
  )
}
