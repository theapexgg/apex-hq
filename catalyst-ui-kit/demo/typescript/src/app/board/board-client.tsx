'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import {
  Dialog,
  DialogActions,
  DialogBody,
  DialogDescription,
  DialogTitle,
} from '@/components/dialog'
import { Field, FieldGroup, Fieldset, Label } from '@/components/fieldset'
import { Input } from '@/components/input'
import { PageHeader } from '@/components/page-header'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import type { KanbanCard, KanbanColumnId, KanbanLabel, KanbanPriority } from '@/data'
import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'

const COLUMNS: { id: KanbanColumnId; title: string }[] = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'in_progress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' },
]

const priorityColor: Record<KanbanPriority, 'zinc' | 'sky' | 'amber' | 'pink'> = {
  low: 'zinc',
  medium: 'sky',
  high: 'amber',
  urgent: 'pink',
}

const labelColor: Record<KanbanLabel, 'pink' | 'lime' | 'sky' | 'orange' | 'amber'> = {
  bug: 'pink',
  content: 'lime',
  infra: 'sky',
  mod: 'orange',
  ops: 'amber',
}

export function BoardClient({ initial }: { initial: KanbanCard[] }) {
  const [cards, setCards] = useState(initial)
  const [dragging, setDragging] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    title: '',
    description: '',
    assignee: 'MIXTRAY',
    priority: 'medium' as KanbanPriority,
    label: 'ops' as KanbanLabel,
    column: 'backlog' as KanbanColumnId,
  })

  const byColumn = useMemo(() => {
    const map: Record<KanbanColumnId, KanbanCard[]> = {
      backlog: [],
      in_progress: [],
      review: [],
      done: [],
    }
    for (const card of cards) {
      map[card.column].push(card)
    }
    for (const id of Object.keys(map) as KanbanColumnId[]) {
      map[id].sort((a, b) => a.order - b.order)
    }
    return map
  }, [cards])

  function moveCard(id: string, column: KanbanColumnId) {
    setCards((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, column, order: byColumn[column].length } : c
      )
    )
  }

  function createCard() {
    if (!form.title.trim()) return
    const next: KanbanCard = {
      id: `k-${Date.now()}`,
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      column: form.column,
      assignee: form.assignee,
      labels: [form.label],
      priority: form.priority,
      order: byColumn[form.column].length,
    }
    setCards((prev) => [...prev, next])
    setOpen(false)
    setForm({
      title: '',
      description: '',
      assignee: 'MIXTRAY',
      priority: 'medium',
      label: 'ops',
      column: 'backlog',
    })
  }

  return (
    <>
      <PageHeader
        eyebrow="Ops"
        title="Kanban"
        description="Staff ops pipeline — move work from backlog through review to done."
        actions={
          <Button color="dark/zinc" onClick={() => setOpen(true)}>
            New card
          </Button>
        }
      />

      <div className="mt-8 -mx-2 overflow-x-auto pb-4">
        <div className="flex min-w-max gap-4 px-2">
          {COLUMNS.map((col) => (
            <div
              key={col.id}
              className="apex-kanban-col flex w-72 flex-col rounded-xl p-3"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                if (dragging) moveCard(dragging, col.id)
                setDragging(null)
              }}
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="font-head text-xs uppercase tracking-[0.14em] text-[var(--apex-gold)]">
                  {col.title}
                </span>
                <Badge color="zinc">{byColumn[col.id].length}</Badge>
              </div>
              <div className="flex flex-1 flex-col gap-2">
                {byColumn[col.id].map((card) => (
                  <motion.div
                    key={card.id}
                    layout
                    draggable
                    onDragStart={() => setDragging(card.id)}
                    onDragEnd={() => setDragging(null)}
                    className="cursor-grab rounded-lg border border-[var(--apex-line)] bg-[var(--apex-bg-panel)] p-3 shadow-[0_1px_0_rgba(234,228,214,0.04)_inset] transition-shadow hover:border-[var(--apex-line-strong)] active:cursor-grabbing"
                    whileHover={{ y: -2 }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-medium text-[var(--apex-text)]">{card.title}</div>
                      <Badge color={priorityColor[card.priority]}>{card.priority}</Badge>
                    </div>
                    {card.description && (
                      <p className="mt-2 line-clamp-2 text-xs text-[var(--apex-text-muted)]">{card.description}</p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {card.labels.map((l) => (
                        <Badge key={l} color={labelColor[l]}>
                          {l}
                        </Badge>
                      ))}
                      <span className="ml-auto text-xs text-[var(--apex-text-faint)]">{card.assignee}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={open} onClose={setOpen} size="md">
        <DialogTitle>New kanban card</DialogTitle>
        <DialogDescription>Add work to the staff ops board.</DialogDescription>
        <DialogBody>
          <Fieldset>
            <FieldGroup>
              <Field>
                <Label>Title</Label>
                <Input
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                />
              </Field>
              <Field>
                <Label>Description</Label>
                <Textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <Label>Assignee</Label>
                  <Input
                    value={form.assignee}
                    onChange={(e) => setForm((f) => ({ ...f, assignee: e.target.value }))}
                  />
                </Field>
                <Field>
                  <Label>Column</Label>
                  <Select
                    value={form.column}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, column: e.target.value as KanbanColumnId }))
                    }
                  >
                    {COLUMNS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field>
                  <Label>Priority</Label>
                  <Select
                    value={form.priority}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, priority: e.target.value as KanbanPriority }))
                    }
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </Select>
                </Field>
                <Field>
                  <Label>Label</Label>
                  <Select
                    value={form.label}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, label: e.target.value as KanbanLabel }))
                    }
                  >
                    <option value="ops">Ops</option>
                    <option value="bug">Bug</option>
                    <option value="content">Content</option>
                    <option value="infra">Infra</option>
                    <option value="mod">Mod</option>
                  </Select>
                </Field>
              </div>
            </FieldGroup>
          </Fieldset>
        </DialogBody>
        <DialogActions>
          <Button plain onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button color="dark/zinc" onClick={createCard}>
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
