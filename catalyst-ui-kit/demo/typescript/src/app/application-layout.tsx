'use client'

import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import {
  Dropdown,
  DropdownButton,
  DropdownDivider,
  DropdownItem,
  DropdownLabel,
  DropdownMenu,
} from '@/components/dropdown'
import { Navbar, NavbarItem, NavbarSection, NavbarSpacer } from '@/components/navbar'
import { NotificationsBell } from '@/components/notifications-bell'
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarHeader,
  SidebarHeading,
  SidebarItem,
  SidebarLabel,
  SidebarSection,
  SidebarSpacer,
} from '@/components/sidebar'
import { SidebarLayout } from '@/components/sidebar-layout'
import {
  ArrowRightStartOnRectangleIcon,
  ChevronUpIcon,
  ShieldCheckIcon,
  UserCircleIcon,
} from '@heroicons/react/16/solid'
import {
  BanknotesIcon,
  BoltIcon,
  CheckCircleIcon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
  HomeIcon,
  MegaphoneIcon,
  ScaleIcon,
  ServerStackIcon,
  ViewColumnsIcon,
  UsersIcon,
} from '@heroicons/react/20/solid'
import { usePathname } from 'next/navigation'

function AccountDropdownMenu({
  anchor,
}: {
  anchor: 'top start' | 'bottom end'
}) {
  async function signOut() {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } catch {
      // ignore
    }
    window.location.href = '/login'
  }

  return (
    <DropdownMenu className="min-w-64" anchor={anchor}>
      <DropdownItem href="/settings">
        <UserCircleIcon />
        <DropdownLabel>My account</DropdownLabel>
      </DropdownItem>
      <DropdownItem href="/staff">
        <ShieldCheckIcon />
        <DropdownLabel>Staff roster</DropdownLabel>
      </DropdownItem>
      <DropdownDivider />
      <DropdownItem onClick={signOut}>
        <ArrowRightStartOnRectangleIcon />
        <DropdownLabel>Sign out</DropdownLabel>
      </DropdownItem>
    </DropdownMenu>
  )
}

function initialsFrom(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'AX'
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase()
  return `${parts[0]![0]}${parts[1]![0]}`.toUpperCase()
}

export function ApplicationLayout({
  children,
  live,
  user,
}: {
  children: React.ReactNode
  live?: {
    playersOnline: number
    playersMax: number
    mcOnline: boolean
    discordOnline: number
    discordMembers: number
  }
  user?: {
    displayName: string
    role: string
    initials: string
  }
}) {
  let pathname = usePathname()
  let displayName = user?.displayName ?? 'Staff'
  let role = user?.role ?? 'HQ'
  let initials = user?.initials ?? initialsFrom(displayName)

  return (
    <SidebarLayout
      navbar={
        <Navbar>
          <NavbarSpacer />
          <NavbarSection>
            {live && (
              <NavbarItem href="/servers" className="max-lg:hidden">
                <Badge color={live.mcOnline ? 'lime' : 'pink'}>
                  {live.playersOnline}/{live.playersMax}
                </Badge>
              </NavbarItem>
            )}
            <NotificationsBell />
            <NavbarItem href="/announcements" aria-label="Announcements">
              <MegaphoneIcon />
            </NavbarItem>
            <Dropdown>
              <DropdownButton as={NavbarItem}>
                <Avatar
                  initials={initials}
                  className="bg-[var(--apex-gold-dim)] text-[var(--apex-gold-bright)]"
                  square
                />
              </DropdownButton>
              <AccountDropdownMenu anchor="bottom end" />
            </Dropdown>
          </NavbarSection>
        </Navbar>
      }
      sidebar={
        <Sidebar>
          <SidebarHeader>
            <SidebarItem href="/">
              <Avatar
                initials="AX"
                className="bg-[var(--apex-gold-dim)] font-display text-[var(--apex-gold-bright)]"
              />
              <SidebarLabel className="font-head tracking-wide uppercase">Apex HQ</SidebarLabel>
            </SidebarItem>
          </SidebarHeader>

          <SidebarBody>
            <SidebarSection>
              <SidebarItem href="/" current={pathname === '/'}>
                <HomeIcon />
                <SidebarLabel>Dashboard</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/players" current={pathname.startsWith('/players')}>
                <UsersIcon />
                <SidebarLabel>Players</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/servers" current={pathname.startsWith('/servers')}>
                <ServerStackIcon />
                <SidebarLabel>Servers</SidebarLabel>
              </SidebarItem>
            </SidebarSection>

            <SidebarSection>
              <SidebarHeading>Operations</SidebarHeading>
              <SidebarItem
                href="/punishments"
                current={pathname.startsWith('/punishments') || pathname.startsWith('/moderation')}
              >
                <ScaleIcon />
                <SidebarLabel>Punishments</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/rules" current={pathname.startsWith('/rules')}>
                <ClipboardDocumentListIcon />
                <SidebarLabel>Rules</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/tickets" current={pathname.startsWith('/tickets')}>
                <BoltIcon />
                <SidebarLabel>Tickets</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/staff" current={pathname.startsWith('/staff')}>
                <ShieldCheckIcon />
                <SidebarLabel>Staff</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/announcements" current={pathname.startsWith('/announcements')}>
                <MegaphoneIcon />
                <SidebarLabel>Announcements</SidebarLabel>
              </SidebarItem>
            </SidebarSection>

            <SidebarSection>
              <SidebarHeading>Staff Work</SidebarHeading>
              <SidebarItem href="/board" current={pathname.startsWith('/board')}>
                <ViewColumnsIcon />
                <SidebarLabel>Kanban</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/todo" current={pathname.startsWith('/todo')}>
                <CheckCircleIcon />
                <SidebarLabel>Todo</SidebarLabel>
              </SidebarItem>
            </SidebarSection>

            <SidebarSection>
              <SidebarHeading>Commerce</SidebarHeading>
              <SidebarItem href="/store" current={pathname.startsWith('/store')}>
                <BanknotesIcon />
                <SidebarLabel>Store</SidebarLabel>
              </SidebarItem>
            </SidebarSection>

            <SidebarSpacer />

            <SidebarSection>
              <SidebarItem href="/settings" current={pathname.startsWith('/settings')}>
                <Cog6ToothIcon />
                <SidebarLabel>Settings</SidebarLabel>
              </SidebarItem>
            </SidebarSection>
          </SidebarBody>

          <SidebarFooter className="max-lg:hidden">
            <div className="mb-3 flex items-center justify-between gap-2 px-2">
              <span className="text-xs/5 text-zinc-500">Network</span>
              <Badge color={live?.mcOnline ? 'lime' : 'zinc'}>
                {live?.mcOnline ? 'Online' : 'Pulse'}
              </Badge>
            </div>
            <Dropdown>
              <DropdownButton as={SidebarItem}>
                <span className="flex min-w-0 items-center gap-3">
                  <Avatar
                    initials={initials}
                    className="size-10 bg-[var(--apex-gold-dim)] text-[var(--apex-gold-bright)]"
                    square
                    alt=""
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm/5 font-medium text-zinc-100">
                      {displayName}
                    </span>
                    <span className="block truncate text-xs/5 font-normal text-[var(--apex-text-muted)]">
                      {role} · HQ
                    </span>
                  </span>
                </span>
                <ChevronUpIcon />
              </DropdownButton>
              <AccountDropdownMenu anchor="top start" />
            </Dropdown>
          </SidebarFooter>
        </Sidebar>
      }
    >
      {children}
    </SidebarLayout>
  )
}
