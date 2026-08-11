'use client'

import { Badge } from '@/components/badge'
import {
  Dropdown,
  DropdownButton,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  DropdownLabel,
  DropdownMenu,
} from '@/components/dropdown'
import { NavbarItem } from '@/components/navbar'
import type { HqNotification } from '@/data'
import { BellIcon } from '@heroicons/react/20/solid'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const kindColor: Record<HqNotification['kind'], 'amber' | 'pink' | 'sky' | 'lime' | 'zinc'> = {
  tebex: 'amber',
  mod: 'pink',
  ticket: 'sky',
  server: 'zinc',
  announce: 'lime',
}

export function NotificationsBell() {
  const [items, setItems] = useState<HqNotification[]>([])
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const res = await fetch('/api/notifications', { cache: 'no-store' })
        if (!res.ok) return
        const data = (await res.json()) as { notifications: HqNotification[] }
        if (!cancelled) {
          setItems(data.notifications ?? [])
          setPulse(true)
          window.setTimeout(() => setPulse(false), 600)
        }
      } catch {
        // ignore — bell stays empty
      }
    }

    load()
    const id = window.setInterval(load, 45_000)
    return () => {
      cancelled = true
      window.clearInterval(id)
    }
  }, [])

  const unread = items.filter((n) => !n.read).length

  return (
    <Dropdown>
      <DropdownButton as={NavbarItem} aria-label="Notifications">
        <span className="relative">
          <BellIcon />
          <AnimatePresence>
            {unread > 0 && (
              <motion.span
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: pulse ? 1.15 : 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-[var(--apex-gold)] text-[9px] font-semibold text-zinc-950"
              >
                {unread > 9 ? '9+' : unread}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </DropdownButton>
      <DropdownMenu className="min-w-80" anchor="bottom end">
        <DropdownHeader>
          <div className="flex items-center justify-between gap-3">
            <span className="font-head text-xs uppercase tracking-[0.14em] text-[var(--apex-gold)]">
              Notifications
            </span>
            {unread > 0 ? <Badge color="amber">{unread} new</Badge> : <Badge color="zinc">Caught up</Badge>}
          </div>
        </DropdownHeader>
        <DropdownDivider />
        {items.length === 0 ? (
          <div className="px-3.5 py-4 text-sm text-zinc-500">No notifications yet.</div>
        ) : (
          items.slice(0, 8).map((n) => (
            <DropdownItem key={n.id} href={n.href ?? '#'}>
              <DropdownLabel>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <Badge color={kindColor[n.kind]}>{n.kind}</Badge>
                    {!n.read && <span className="size-1.5 rounded-full bg-[var(--apex-gold-bright)]" />}
                    <span className="text-xs text-zinc-500">{n.createdAt}</span>
                  </div>
                  <span className="font-medium text-zinc-100">{n.title}</span>
                  <span className="text-xs text-zinc-500">{n.body}</span>
                </div>
              </DropdownLabel>
            </DropdownItem>
          ))
        )}
        <DropdownDivider />
        <DropdownItem href="/store">
          <DropdownLabel>Store & Tebex feed →</DropdownLabel>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )
}
