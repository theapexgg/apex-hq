'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { PageHeader } from '@/components/page-header'
import { Textarea } from '@/components/textarea'
import type { RuleSection } from '@/data'
import clsx from 'clsx'
import { useMemo, useState } from 'react'

export function RulesClient({ initial }: { initial: RuleSection[] }) {
  const [sections, setSections] = useState(
    () => [...initial].sort((a, b) => a.order - b.order)
  )
  const [selectedId, setSelectedId] = useState(sections[0]?.id ?? '')
  const selected = sections.find((s) => s.id === selectedId) ?? sections[0]
  const [ruleId, setRuleId] = useState(selected?.rules[0]?.id ?? '')

  const rule = useMemo(() => {
    const sec = sections.find((s) => s.id === selectedId) ?? sections[0]
    return sec?.rules.find((r) => r.id === ruleId) ?? sec?.rules[0]
  }, [sections, selectedId, ruleId])

  function updateSection(id: string, patch: Partial<RuleSection>) {
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  }

  function updateRule(sectionId: string, id: string, patch: { title?: string; body?: string }) {
    setSections((prev) =>
      prev.map((s) =>
        s.id !== sectionId
          ? s
          : { ...s, rules: s.rules.map((r) => (r.id === id ? { ...r, ...patch } : r)) }
      )
    )
  }

  function addSection() {
    const id = `rs-${Date.now()}`
    const next: RuleSection = {
      id,
      title: 'New section',
      status: 'draft',
      order: sections.length,
      rules: [{ id: `r-${Date.now()}`, title: 'New rule', body: '', order: 0 }],
    }
    setSections((prev) => [...prev, next])
    setSelectedId(id)
    setRuleId(next.rules[0]!.id)
  }

  function addRule() {
    if (!selectedId) return
    const id = `r-${Date.now()}`
    setSections((prev) =>
      prev.map((s) =>
        s.id !== selectedId
          ? s
          : {
              ...s,
              rules: [...s.rules, { id, title: 'New rule', body: '', order: s.rules.length }],
            }
      )
    )
    setRuleId(id)
  }

  function moveSection(id: string, dir: -1 | 1) {
    setSections((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order)
      const idx = sorted.findIndex((s) => s.id === id)
      const swap = idx + dir
      if (idx < 0 || swap < 0 || swap >= sorted.length) return prev
      const a = sorted[idx]!
      const b = sorted[swap]!
      const tmp = a.order
      a.order = b.order
      b.order = tmp
      return [...sorted]
    })
  }

  const previewSections = [...sections].sort((a, b) => a.order - b.order).filter((s) => s.status === 'live')

  return (
    <>
      <PageHeader
        eyebrow="Content"
        title="Rules"
        description="Edit network rules by section. Draft locally, mark Live when ready to publish to theapex.gg."
        actions={
          <>
            <Button outline onClick={addSection}>
              Add section
            </Button>
            <Button
              color="dark/zinc"
              onClick={() => selected && updateSection(selected.id, { status: 'live' })}
            >
              Mark section live
            </Button>
          </>
        }
      />

      <div className="mt-8 grid gap-5 xl:grid-cols-12">
        <aside className="apex-split-list space-y-1 overflow-hidden rounded-xl p-2 xl:col-span-3">
          {[...sections]
            .sort((a, b) => a.order - b.order)
            .map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSelectedId(s.id)
                  setRuleId(s.rules[0]?.id ?? '')
                }}
                className={clsx(
                  'flex w-full items-center gap-2 rounded-lg border border-transparent px-3 py-3 text-left transition-colors hover:bg-[var(--apex-cream)]',
                  selected?.id === s.id && 'apex-row-active'
                )}
              >
                <span className="min-w-0 flex-1 truncate font-medium">{s.title}</span>
                <Badge color={s.status === 'live' ? 'lime' : 'zinc'}>{s.status}</Badge>
              </button>
            ))}
        </aside>

        <div className="space-y-4 xl:col-span-5">
          {selected && (
            <div className="apex-split-detail space-y-4 rounded-xl p-5">
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  value={selected.title}
                  onChange={(e) => updateSection(selected.id, { title: e.target.value })}
                  className="flex-1"
                />
                <Button plain onClick={() => moveSection(selected.id, -1)}>
                  ↑
                </Button>
                <Button plain onClick={() => moveSection(selected.id, 1)}>
                  ↓
                </Button>
                <Button
                  outline
                  onClick={() =>
                    updateSection(selected.id, {
                      status: selected.status === 'live' ? 'draft' : 'live',
                    })
                  }
                >
                  {selected.status === 'live' ? 'Set draft' : 'Set live'}
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {selected.rules
                  .slice()
                  .sort((a, b) => a.order - b.order)
                  .map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRuleId(r.id)}
                      className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                        rule?.id === r.id
                          ? 'bg-[var(--apex-gold-dim)] text-[var(--apex-gold-bright)]'
                          : 'bg-[var(--apex-cream)] text-[var(--apex-text-muted)] hover:text-[var(--apex-text)]'
                      }`}
                    >
                      {r.title || 'Untitled'}
                    </button>
                  ))}
                <Button plain onClick={addRule}>
                  + Rule
                </Button>
              </div>

              {rule && (
                <div className="space-y-3">
                  <Input
                    value={rule.title}
                    onChange={(e) => updateRule(selected.id, rule.id, { title: e.target.value })}
                    placeholder="Rule title"
                  />
                  <Textarea
                    rows={10}
                    value={rule.body}
                    onChange={(e) => updateRule(selected.id, rule.id, { body: e.target.value })}
                    placeholder="Rule body…"
                  />
                </div>
              )}
            </div>
          )}
        </div>

        <div className="xl:col-span-4">
          <div className="font-head mb-3 text-sm uppercase tracking-[0.12em] text-[var(--apex-gold)]">
            Live preview
          </div>
          <div className="apex-rule-preview rounded-xl p-5">
            <div className="font-display text-4xl tracking-wide text-[var(--apex-gold-bright)]">
              THE APEX
            </div>
            <div className="mt-1 text-sm text-[var(--apex-text-muted)]">Network rules · live sections only</div>
            <div className="mt-6 space-y-6">
              {previewSections.length === 0 ? (
                <p className="text-sm text-[var(--apex-text-muted)]">No live sections yet.</p>
              ) : (
                previewSections.map((s) => (
                  <div key={s.id}>
                    <h3 className="font-head text-lg uppercase tracking-wide text-[var(--apex-text)]">
                      {s.title}
                    </h3>
                    <ol className="mt-3 space-y-3">
                      {s.rules
                        .slice()
                        .sort((a, b) => a.order - b.order)
                        .map((r, i) => (
                          <li key={r.id} className="text-sm">
                            <div className="font-medium text-[var(--apex-gold)]">
                              {i + 1}. {r.title}
                            </div>
                            <p className="mt-1 whitespace-pre-wrap text-[var(--apex-text-muted)]">{r.body}</p>
                          </li>
                        ))}
                    </ol>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
