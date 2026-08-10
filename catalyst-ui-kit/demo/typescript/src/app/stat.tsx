import { Badge } from '@/components/badge'
import { Divider } from '@/components/divider'
import clsx from 'clsx'

export function Stat({
  title,
  value,
  change,
  hint,
  accent,
}: {
  title: string
  value: string
  change?: string
  hint?: string
  accent?: boolean
}) {
  return (
    <div className={clsx(accent && 'rounded-xl bg-zinc-950 px-4 py-1 text-white dark:bg-white dark:text-zinc-950')}>
      <Divider soft={!accent} className={clsx(accent && 'border-white/20 dark:border-zinc-950/20')} />
      <div className={clsx('mt-6 text-lg/6 font-medium sm:text-sm/6', accent && 'text-white/80 dark:text-zinc-950/70')}>
        {title}
      </div>
      <div className="mt-3 text-3xl/8 font-semibold tracking-tight sm:text-2xl/8">{value}</div>
      {(change || hint) && (
        <div className="mt-3 text-sm/6 sm:text-xs/6">
          {change && (
            <Badge color={change.startsWith('+') ? 'lime' : change.startsWith('-') ? 'pink' : 'zinc'}>{change}</Badge>
          )}{' '}
          {hint && (
            <span className={clsx(accent ? 'text-white/60 dark:text-zinc-950/55' : 'text-zinc-500')}>{hint}</span>
          )}
        </div>
      )}
    </div>
  )
}
