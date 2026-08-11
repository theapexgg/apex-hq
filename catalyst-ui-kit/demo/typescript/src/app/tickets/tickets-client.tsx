'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { FilterBar, PageHeader, SplitPane, StatCard } from '@/components/page-header'
import { Select } from '@/components/select'
import type { Ticket, TicketSource, TicketStatus, TicketType } from '@/data'
import clsx from 'clsx'
import { useMemo, useState } from 'react'

const sourceColor: Record<TicketSource, 'sky' | 'amber'> = {
  discord: 'sky',
  website: 'amber',
}

const statusColor: Record<TicketStatus, 'lime' | 'amber' | 'zinc'> = {
  open: 'lime',
  waiting: 'amber',
  closed: 'zinc',
}

export function TicketsClient({ initial }: { initial: Ticket[] }) {
  const [tickets, setTickets] = useState(initial)
  const [selectedId, setSelectedId] = useState(initial.find((t) => t.status !== 'closed')?.id ?? initial[0]?.id)
  const [source, setSource] = useState<'all' | TicketSource>('all')
  const [status, setStatus] = useState<'all' | TicketStatus>('all')
  const [type, setType] = useState<'all' | TicketType>('all')

  const filtered = useMemo(() => {
    return tickets.filter((t) => {
      if (source !== 'all' && t.source !== source) return false
      if (status !== 'all' && t.status !== status) return false
      if (type !== 'all' && t.type !== type) return false
      return true
    })
  }, [tickets, source, status, type])

  const selected = tickets.find((t) => t.id === selectedId) ?? filtered[0]

  function setTicketStatus(id: string, next: TicketStatus) {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: next, updatedAt: 'just now' } : t))
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Support"
        title="Tickets"
        description="Players open tickets in Discord. HQ is staff triage — website appeals land here too."
        actions={
          <Button outline href="https://discord.gg/theapex" target="_blank">
            Open Discord
          </Button>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-4">
        <StatCard
          label="Open"
          value={String(tickets.filter((t) => t.status === 'open').length)}
          accent
        />
        <StatCard
          label="Waiting"
          value={String(tickets.filter((t) => t.status === 'waiting').length)}
        />
        <StatCard
          label="Discord"
          value={String(tickets.filter((t) => t.source === 'discord' && t.status !== 'closed').length)}
        />
        <StatCard
          label="Website appeals"
          value={String(tickets.filter((t) => t.source === 'website' && t.status !== 'closed').length)}
        />
      </div>

      <FilterBar className="mt-6">
        <Select className="w-36" value={source} onChange={(e) => setSource(e.target.value as typeof source)}>
          <option value="all">All sources</option>
          <option value="discord">Discord</option>
          <option value="website">Website</option>
        </Select>
        <Select className="w-36" value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
          <option value="all">All status</option>
          <option value="open">Open</option>
          <option value="waiting">Waiting</option>
          <option value="closed">Closed</option>
        </Select>
        <Select className="w-40" value={type} onChange={(e) => setType(e.target.value as typeof type)}>
          <option value="all">All types</option>
          <option value="support">Support</option>
          <option value="report">Report</option>
          <option value="unban">Unban appeal</option>
          <option value="store">Store</option>
        </Select>
      </FilterBar>

      <SplitPane
        className="mt-6"
        list={
          <ul className="max-h-[70vh] space-y-0 overflow-y-auto p-2">
            {filtered.map((ticket) => (
              <li key={ticket.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(ticket.id)}
                  className={clsx(
                    'w-full rounded-lg border border-transparent px-3 py-3 text-left transition-colors hover:bg-[var(--apex-cream)]',
                    selected?.id === ticket.id && 'apex-row-active'
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[var(--apex-text-faint)]">#{ticket.id}</span>
                    <Badge color={sourceColor[ticket.source]}>{ticket.source}</Badge>
                    <Badge color="zinc">{ticket.type}</Badge>
                    <Badge color={statusColor[ticket.status]}>{ticket.status}</Badge>
                  </div>
                  <div className="mt-2 truncate font-medium text-[var(--apex-text)]">{ticket.subject}</div>
                  <div className="mt-1 text-xs text-[var(--apex-text-muted)]">
                    {ticket.player} · {ticket.updatedAt}
                  </div>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-4 py-10 text-center text-sm text-[var(--apex-text-muted)]">
                No tickets match these filters.
              </li>
            )}
          </ul>
        }
        detail={
          <div className="p-5">
            {selected ? (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-xs text-[var(--apex-text-faint)]">#{selected.id}</div>
                    <h2 className="mt-1 font-head text-xl uppercase tracking-wide text-[var(--apex-text)]">
                      {selected.subject}
                    </h2>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Badge color={sourceColor[selected.source]}>{selected.source}</Badge>
                      <Badge color="zinc">{selected.type}</Badge>
                      <Badge color={statusColor[selected.status]}>{selected.status}</Badge>
                      {selected.linkedPunishmentId && (
                        <Badge color="pink">punishment {selected.linkedPunishmentId}</Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button outline onClick={() => setTicketStatus(selected.id, 'waiting')}>
                      Waiting
                    </Button>
                    <Button outline onClick={() => setTicketStatus(selected.id, 'open')}>
                      Reopen
                    </Button>
                    <Button color="dark/zinc" onClick={() => setTicketStatus(selected.id, 'closed')}>
                      Close
                    </Button>
                  </div>
                </div>

                <div className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
                  <Meta label="Player" value={selected.player} />
                  <Meta label="Assignee" value={selected.assignee ?? 'Unassigned'} />
                  <Meta label="Opened" value={selected.createdAt} />
                </div>

                {selected.linkedPunishmentId && (
                  <div className="mt-4">
                    <Button plain href="/punishments">
                      View linked punishment →
                    </Button>
                  </div>
                )}

                <div className="mt-8">
                  <div className="font-head text-sm uppercase tracking-[0.12em] text-[var(--apex-gold)]">
                    Transcript
                  </div>
                  <ul className="mt-4 space-y-3">
                    {selected.transcript.map((line, i) => (
                      <li
                        key={`${selected.id}-${i}`}
                        className="rounded-lg border border-[var(--apex-line)] bg-[var(--apex-cream)] px-3 py-3"
                      >
                        <div className="flex items-center gap-2 text-xs text-[var(--apex-text-faint)]">
                          <span className="font-medium text-[var(--apex-text)]">{line.author}</span>
                          <span>{line.at}</span>
                        </div>
                        <p className="mt-1 text-sm text-[var(--apex-text-muted)]">{line.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <p className="text-sm text-[var(--apex-text-muted)]">Select a ticket to triage.</p>
            )}
          </div>
        }
      />
    </>
  )
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[var(--apex-line)] bg-[var(--apex-cream)] px-3 py-2">
      <div className="text-xs text-[var(--apex-text-faint)]">{label}</div>
      <div className="mt-0.5 font-medium text-[var(--apex-text)]">{value}</div>
    </div>
  )
}
