import { BoardClient } from '@/app/board/board-client'
import { getKanbanCards } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Kanban' }

export default async function BoardPage() {
  const cards = await getKanbanCards()
  return <BoardClient initial={cards} />
}
