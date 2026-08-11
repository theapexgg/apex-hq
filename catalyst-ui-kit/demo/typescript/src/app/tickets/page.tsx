import { TicketsClient } from '@/app/tickets/tickets-client'
import { getTickets } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Tickets' }

export default async function TicketsPage() {
  const tickets = await getTickets()
  return <TicketsClient initial={tickets} />
}
