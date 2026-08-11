'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Checkbox, CheckboxField } from '@/components/checkbox'
import { Input } from '@/components/input'
import { PageHeader, StatCard } from '@/components/page-header'
import { Select } from '@/components/select'
import type { KanbanPriority, TodoBucket, TodoItem } from '@/data'
import { Label } from '@/components/fieldset'
import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

const buckets: { id: TodoBucket; title: string }[] = [
  { id: 'today', title: 'Today' },
  { id: 'week', title: 'This week' },
  { id: 'later', title: 'Later' },
]

const priorityColor: Record<KanbanPriority, 'zinc' | 'sky' | 'amber' | 'pink'> = {
  low: 'zinc',
  medium: 'sky',
  high: 'amber',
  urgent: 'pink',
}

export function TodoClient({ initial }: { initial: TodoItem[] }) {
  const [items, setItems] = useState(initial)
  const [title, setTitle] = useState('')
  const [bucket, setBucket] = useState<TodoBucket>('today')
  const [priority, setPriority] = useState<KanbanPriority>('medium')
  const [shared, setShared] = useState(true)

  const openCount = items.filter((t) => !t.done).length
  const todayOpen = items.filter((t) => t.bucket === 'today' && !t.done).length

  const grouped = useMemo(() => {
    const map: Record<TodoBucket, TodoItem[]> = { today: [], week: [], later: [] }
    for (const item of items) map[item.bucket].push(item)
    return map
  }, [items])

  function toggle(id: string) {
    setItems((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function addTodo(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    const next: TodoItem = {
      id: `td-${Date.now()}`,
      title: title.trim(),
      done: false,
      bucket,
      priority,
      assignee: 'You',
      due: bucket === 'today' ? 'Today' : undefined,
      shared,
    }
    setItems((prev) => [next, ...prev])
    setTitle('')
  }

  return (
    <>
      <PageHeader
        eyebrow="Staff"
        title="Todo"
        description="Personal and shared staff checklists — separate from the Kanban pipeline."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <StatCard label="Open" value={String(openCount)} accent />
        <StatCard label="Due today" value={String(todayOpen)} />
        <StatCard label="Shared" value={String(items.filter((t) => t.shared && !t.done).length)} />
      </div>

      <form
        onSubmit={addTodo}
        className="apex-toolbar mt-8 flex flex-wrap items-end gap-3"
      >
        <div className="min-w-[14rem] flex-1">
          <Label>New todo</Label>
          <Input
            className="mt-2"
            placeholder="What needs doing?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="w-36">
          <Label>Bucket</Label>
          <Select
            className="mt-2"
            value={bucket}
            onChange={(e) => setBucket(e.target.value as TodoBucket)}
          >
            <option value="today">Today</option>
            <option value="week">This week</option>
            <option value="later">Later</option>
          </Select>
        </div>
        <div className="w-36">
          <Label>Priority</Label>
          <Select
            className="mt-2"
            value={priority}
            onChange={(e) => setPriority(e.target.value as KanbanPriority)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </Select>
        </div>
        <CheckboxField>
          <Checkbox checked={shared} onChange={setShared} />
          <Label>Shared</Label>
        </CheckboxField>
        <Button type="submit" color="dark/zinc">
          Add
        </Button>
      </form>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {buckets.map((b) => (
          <section key={b.id} className="apex-surface rounded-xl p-4">
            <div className="font-head text-sm uppercase tracking-[0.12em] text-[var(--apex-gold)]">
              {b.title}
            </div>
            <ul className="mt-4 space-y-2">
              <AnimatePresence initial={false}>
                {grouped[b.id].map((item) => (
                  <motion.li
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className={`apex-panel flex items-start gap-3 rounded-xl px-3 py-3 ${
                      item.done ? 'opacity-55' : ''
                    }`}
                  >
                    <Checkbox
                      checked={item.done}
                      onChange={() => toggle(item.id)}
                      className="mt-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-sm font-medium ${
                          item.done ? 'line-through text-[var(--apex-text-faint)]' : 'text-[var(--apex-text)]'
                        }`}
                      >
                        {item.title}
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <Badge color={priorityColor[item.priority]}>{item.priority}</Badge>
                        {item.shared ? <Badge color="sky">shared</Badge> : <Badge color="zinc">personal</Badge>}
                        {item.due && <span className="text-xs text-[var(--apex-text-faint)]">{item.due}</span>}
                        <span className="text-xs text-[var(--apex-text-faint)]">{item.assignee}</span>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
              {grouped[b.id].length === 0 && (
                <li className="rounded-xl border border-dashed border-[var(--apex-line)] px-3 py-6 text-center text-sm text-[var(--apex-text-muted)]">
                  Nothing here.
                </li>
              )}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
