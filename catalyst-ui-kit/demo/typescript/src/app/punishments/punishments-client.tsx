'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Field, FieldGroup, Fieldset, Label } from '@/components/fieldset'
import { Input } from '@/components/input'
import { EmptyState, FilterBar, PageHeader, SectionHeader, StatCard } from '@/components/page-header'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import type { Punishment } from '@/data'
import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

const typeColor: Record<Punishment['type'], 'pink' | 'amber' | 'zinc' | 'orange' | 'sky'> = {
  ban: 'pink',
  tempban: 'orange',
  mute: 'amber',
  warn: 'sky',
  kick: 'zinc',
}

export function PunishmentsClient({ initial }: { initial: Punishment[] }) {
  const [items, setItems] = useState(initial)
  const [query, setQuery] = useState('')
  const [type, setType] = useState<'all' | Punishment['type']>('all')
  const [status, setStatus] = useState<'all' | 'active' | 'expired'>('all')
  const [expanded, setExpanded] = useState<string | null>(initial[0]?.id ?? null)

  const [form, setForm] = useState({
    player: '',
    type: 'warn' as Punishment['type'],
    duration: '1d',
    reason: '',
    evidence: '',
  })

  const filtered = useMemo(() => {
    return items.filter((p) => {
      if (type !== 'all' && p.type !== type) return false
      if (status === 'active' && !p.active) return false
      if (status === 'expired' && p.active) return false
      if (query.trim()) {
        const q = query.toLowerCase()
        const hay = `${p.player} ${p.reason} ${p.staff} ${p.evidence ?? ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [items, query, type, status])

  const active = items.filter((p) => p.active)

  function issuePunishment(e: React.FormEvent) {
    e.preventDefault()
    if (!form.player.trim() || !form.reason.trim()) return
    const next: Punishment = {
      id: `p-${Date.now()}`,
      player: form.player.trim(),
      type: form.type,
      reason: form.reason.trim(),
      evidence: form.evidence.trim() || undefined,
      staff: 'You',
      createdAt: 'Just now',
      expiresAt: form.type === 'ban' || form.type === 'kick' || form.type === 'warn' ? undefined : `in ${form.duration}`,
      active: form.type !== 'kick',
    }
    setItems((prev) => [next, ...prev])
    setExpanded(next.id)
    setForm({ player: '', type: 'warn', duration: '1d', reason: '', evidence: '' })
  }

  return (
    <>
      <PageHeader
        eyebrow="Moderation"
        title="Punishments"
        description="Issue bans, mutes, warns, and kicks — then audit the full ledger."
        actions={
          <Button outline href="/tickets">
            Appeal queue
          </Button>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-4">
        <StatCard label="Active" value={String(active.length)} accent />
        <StatCard
          label="Bans"
          value={String(active.filter((p) => p.type === 'ban' || p.type === 'tempban').length)}
        />
        <StatCard label="Mutes" value={String(active.filter((p) => p.type === 'mute').length)} />
        <StatCard label="Warns" value={String(active.filter((p) => p.type === 'warn').length)} />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-5">
        <div className="xl:col-span-2">
          <SectionHeader title="Issue punishment" className="mb-4" />
          <form className="apex-panel space-y-6 rounded-xl p-5" onSubmit={issuePunishment}>
            <Fieldset>
              <FieldGroup>
                <Field>
                  <Label>Player</Label>
                  <Input
                    name="player"
                    placeholder="Username"
                    value={form.player}
                    onChange={(e) => setForm((f) => ({ ...f, player: e.target.value }))}
                  />
                </Field>
                <Field>
                  <Label>Type</Label>
                  <Select
                    name="type"
                    value={form.type}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, type: e.target.value as Punishment['type'] }))
                    }
                  >
                    <option value="warn">Warn</option>
                    <option value="kick">Kick</option>
                    <option value="mute">Mute</option>
                    <option value="tempban">Temp ban</option>
                    <option value="ban">Permanent ban</option>
                  </Select>
                </Field>
                <Field>
                  <Label>Duration</Label>
                  <Select
                    name="duration"
                    value={form.duration}
                    onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
                  >
                    <option value="1h">1 hour</option>
                    <option value="1d">1 day</option>
                    <option value="7d">7 days</option>
                    <option value="30d">30 days</option>
                    <option value="perm">Permanent</option>
                  </Select>
                </Field>
                <Field>
                  <Label>Reason</Label>
                  <Textarea
                    name="reason"
                    rows={3}
                    placeholder="Rule broken…"
                    value={form.reason}
                    onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))}
                  />
                </Field>
                <Field>
                  <Label>Evidence</Label>
                  <Textarea
                    name="evidence"
                    rows={2}
                    placeholder="Clip, logs, AC flag…"
                    value={form.evidence}
                    onChange={(e) => setForm((f) => ({ ...f, evidence: e.target.value }))}
                  />
                </Field>
              </FieldGroup>
            </Fieldset>
            <Button type="submit" color="dark/zinc">
              Apply punishment
            </Button>
          </form>
        </div>

        <div className="xl:col-span-3">
          <SectionHeader title="Punishment list" className="mb-4" />
          <FilterBar className="mb-4">
            <Input
              className="w-44"
              placeholder="Search player / staff"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Select
              className="w-32"
              value={type}
              onChange={(e) => setType(e.target.value as typeof type)}
            >
              <option value="all">All types</option>
              <option value="ban">Ban</option>
              <option value="tempban">Tempban</option>
              <option value="mute">Mute</option>
              <option value="warn">Warn</option>
              <option value="kick">Kick</option>
            </Select>
            <Select
              className="w-32"
              value={status}
              onChange={(e) => setStatus(e.target.value as typeof status)}
            >
              <option value="all">All status</option>
              <option value="active">Active</option>
              <option value="expired">Inactive</option>
            </Select>
          </FilterBar>

          <div className="space-y-2">
            {filtered.length === 0 ? (
              <EmptyState
                title="No matches"
                body="Try clearing filters or issue a new punishment from the form."
              />
            ) : (
              filtered.map((p) => {
                const open = expanded === p.id
                return (
                  <div key={p.id} className="apex-panel overflow-hidden rounded-xl">
                    <button
                      type="button"
                      className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--apex-cream)]"
                      onClick={() => setExpanded(open ? null : p.id)}
                    >
                      <Badge color={typeColor[p.type]}>{p.type}</Badge>
                      <span className="min-w-0 flex-1 truncate font-medium">{p.player}</span>
                      <span className="hidden text-sm text-[var(--apex-text-muted)] sm:inline">{p.staff}</span>
                      <Badge color={p.active ? 'lime' : 'zinc'}>{p.active ? 'active' : 'inactive'}</Badge>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden border-t border-[var(--apex-line)]"
                        >
                          <div className="grid gap-3 px-4 py-4 text-sm sm:grid-cols-2">
                            <div>
                              <div className="text-xs text-[var(--apex-text-faint)]">Reason</div>
                              <div className="mt-1 text-[var(--apex-text-muted)]">{p.reason}</div>
                            </div>
                            <div>
                              <div className="text-xs text-[var(--apex-text-faint)]">Evidence</div>
                              <div className="mt-1 text-[var(--apex-text-muted)]">{p.evidence || '—'}</div>
                            </div>
                            <div>
                              <div className="text-xs text-[var(--apex-text-faint)]">Issued</div>
                              <div className="mt-1 text-[var(--apex-text-muted)]">{p.createdAt}</div>
                            </div>
                            <div>
                              <div className="text-xs text-[var(--apex-text-faint)]">Expires</div>
                              <div className="mt-1 text-[var(--apex-text-muted)]">{p.expiresAt || 'Never'}</div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </>
  )
}
