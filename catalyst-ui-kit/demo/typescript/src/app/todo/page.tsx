import { TodoClient } from '@/app/todo/todo-client'
import { getTodos } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Todo' }

export default async function TodoPage() {
  const todos = await getTodos()
  return <TodoClient initial={todos} />
}
