import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Heading, Subheading } from '@/components/heading'
import { Text } from '@/components/text'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Tickets' }

const tickets = [
  {
    id: 'T-1042',
    player: 'SpawnCamp3r',
    subject: 'Unban appeal — false KillAura',
    category: 'Appeal',
    priority: 'high',
    status: 'open',
    assignee: 'ModMaven',
    updated: '12m ago',
  },
  {
    id: 'T-1041',
    player: 'SoupGod99',
    subject: 'Store rank not applied',
    category: 'Store',
    priority: 'critical',
    status: 'open',
    assignee: 'ApexAdmin',
    updated: '34m ago',
  },
  {
    id: 'T-1038',
    player: 'KitQueen',
    subject: 'Team rename request',
    category: 'Teams',
    priority: 'normal',
    status: 'pending',
    assignee: 'HelpfulHazel',
    updated: '2h ago',
  },
  {
    id: 'T-1033',
    player: 'FrostPvP',
    subject: 'Report: ToxicTom harassment',
    category: 'Report',
    priority: 'high',
    status: 'open',
    assignee: 'Unassigned',
    updated: '3h ago',
  },
  {
    id: 'T-1020',
    player: 'newplayer_88',
    subject: 'How do kits work?',
    category: 'Support',
    priority: 'low',
    status: 'resolved',
    assignee: 'HelpfulHazel',
    updated: '1d ago',
  },
]

export default function TicketsPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Tickets</Heading>
          <Text className="mt-2">Appeals, reports, store issues — triage queue for staff on duty.</Text>
        </div>
        <Button>New ticket</Button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-4">
        <CardStat label="Open" value={String(tickets.filter((t) => t.status === 'open').length)} />
        <CardStat label="Pending" value={String(tickets.filter((t) => t.status === 'pending').length)} />
        <CardStat label="Critical" value={String(tickets.filter((t) => t.priority === 'critical').length)} />
        <CardStat label="Unassigned" value={String(tickets.filter((t) => t.assignee === 'Unassigned').length)} />
      </div>

      <Subheading className="mt-10">Queue</Subheading>
      <ul className="mt-4 space-y-3">
        {tickets.map((ticket) => (
          <li
            key={ticket.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-zinc-950/2.5 px-5 py-4 dark:bg-white/2.5"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-zinc-500">{ticket.id}</span>
                <Badge
                  color={
                    ticket.priority === 'critical'
                      ? 'pink'
                      : ticket.priority === 'high'
                        ? 'orange'
                        : ticket.priority === 'low'
                          ? 'zinc'
                          : 'sky'
                  }
                >
                  {ticket.priority}
                </Badge>
                <Badge color="zinc">{ticket.category}</Badge>
                <Badge
                  color={ticket.status === 'open' ? 'lime' : ticket.status === 'pending' ? 'amber' : 'zinc'}
                >
                  {ticket.status}
                </Badge>
              </div>
              <div className="mt-2 font-medium">{ticket.subject}</div>
              <div className="mt-1 text-sm text-zinc-500">
                {ticket.player} · {ticket.assignee} · {ticket.updated}
              </div>
            </div>
            <Button outline>Open</Button>
          </li>
        ))}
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
