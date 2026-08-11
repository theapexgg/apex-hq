import { Badge } from '@/components/badge'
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
    <div
      className={clsx(
        'apex-panel rounded-xl px-4 py-4',
        accent && 'ring-1 ring-[var(--apex-line-strong)]'
      )}
    >
      <div className="font-head text-xs uppercase tracking-[0.14em] text-[var(--apex-text-muted)]">{title}</div>
      <div className="mt-2 font-display text-3xl tracking-wide text-[var(--apex-text)] sm:text-2xl">
        {value}
      </div>
      {(change || hint) && (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm sm:text-xs">
          {change && (
            <Badge color={change.startsWith('+') ? 'lime' : change.startsWith('-') ? 'pink' : 'zinc'}>
              {change}
            </Badge>
          )}
          {hint && <span className="text-[var(--apex-text-faint)]">{hint}</span>}
        </div>
      )}
    </div>
  )
}
