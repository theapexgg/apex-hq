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
  ChevronDownIcon,
  ChevronUpIcon,
  Cog8ToothIcon,
  ShieldCheckIcon,
  UserCircleIcon,
} from '@heroicons/react/16/solid'
import {
  BanknotesIcon,
  BoltIcon,
  CalendarDaysIcon,
  ChartBarSquareIcon,
  Cog6ToothIcon,
  ComputerDesktopIcon,
  GlobeAltIcon,
  HandThumbUpIcon,
  HomeIcon,
  MegaphoneIcon,
  NewspaperIcon,
  ScaleIcon,
  ServerStackIcon,
  UserGroupIcon,
  UsersIcon,
} from '@heroicons/react/20/solid'
import { usePathname } from 'next/navigation'

function AccountDropdownMenu({ anchor }: { anchor: 'top start' | 'bottom end' }) {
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

export function ApplicationLayout({
  children,
  live,
}: {
  children: React.ReactNode
  live?: {
    playersOnline: number
    playersMax: number
    mcOnline: boolean
    discordOnline: number
    discordMembers: number
  }
}) {
  let pathname = usePathname()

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
            <NavbarItem href="/announcements" aria-label="Announcements">
              <MegaphoneIcon />
            </NavbarItem>
            <Dropdown>
              <DropdownButton as={NavbarItem}>
                <Avatar initials="AT" className="bg-[var(--apex-gold-dim)] text-[var(--apex-gold-bright)]" square />
              </DropdownButton>
              <AccountDropdownMenu anchor="bottom end" />
            </Dropdown>
          </NavbarSection>
        </Navbar>
      }
      sidebar={
        <Sidebar>
          <SidebarHeader>
            <Dropdown>
              <DropdownButton as={SidebarItem}>
                <Avatar initials="AX" className="bg-[var(--apex-gold-dim)] font-display text-[var(--apex-gold-bright)]" />
                <SidebarLabel className="font-head tracking-wide uppercase">Apex HQ</SidebarLabel>
                <ChevronDownIcon />
              </DropdownButton>
              <DropdownMenu className="min-w-80 lg:min-w-64" anchor="bottom start">
                <DropdownItem href="/settings">
                  <Cog8ToothIcon />
                  <DropdownLabel>HQ Settings</DropdownLabel>
                </DropdownItem>
                <DropdownDivider />
                <DropdownItem href="/">
                  <Avatar slot="icon" initials="AX" className="bg-[var(--apex-gold-dim)] text-[var(--apex-gold-bright)]" />
                  <DropdownLabel>THE APEX · Network</DropdownLabel>
                </DropdownItem>
                <DropdownItem href="/servers">
                  <Avatar slot="icon" initials="S3" className="bg-emerald-600 text-white" />
                  <DropdownLabel>Season 3 Ops</DropdownLabel>
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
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
              <SidebarItem href="/analytics" current={pathname.startsWith('/analytics')}>
                <ChartBarSquareIcon />
                <SidebarLabel>Analytics</SidebarLabel>
              </SidebarItem>
            </SidebarSection>

            <SidebarSection>
              <SidebarHeading>Operations</SidebarHeading>
              <SidebarItem href="/announcements" current={pathname.startsWith('/announcements')}>
                <MegaphoneIcon />
                <SidebarLabel>Announcements</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/moderation" current={pathname.startsWith('/moderation')}>
                <ScaleIcon />
                <SidebarLabel>Moderation</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/staff" current={pathname.startsWith('/staff')}>
                <ShieldCheckIcon />
                <SidebarLabel>Staff</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/tickets" current={pathname.startsWith('/tickets')}>
                <BoltIcon />
                <SidebarLabel>Tickets</SidebarLabel>
              </SidebarItem>
            </SidebarSection>

            <SidebarSection>
              <SidebarHeading>Growth</SidebarHeading>
              <SidebarItem href="/votes" current={pathname.startsWith('/votes')}>
                <HandThumbUpIcon />
                <SidebarLabel>Vote Links</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/store" current={pathname.startsWith('/store')}>
                <BanknotesIcon />
                <SidebarLabel>Store</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/seasons" current={pathname.startsWith('/seasons')}>
                <CalendarDaysIcon />
                <SidebarLabel>Seasons & Sprints</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/teams" current={pathname.startsWith('/teams')}>
                <UserGroupIcon />
                <SidebarLabel>Teams</SidebarLabel>
              </SidebarItem>
            </SidebarSection>

            <SidebarSection>
              <SidebarHeading>Website</SidebarHeading>
              <SidebarItem href="/website" current={pathname === '/website'}>
                <GlobeAltIcon />
                <SidebarLabel>theapex.gg Editor</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/news" current={pathname.startsWith('/news')}>
                <NewspaperIcon />
                <SidebarLabel>News CMS</SidebarLabel>
              </SidebarItem>
              <SidebarItem href="/website/preview" current={pathname.startsWith('/website/preview')}>
                <ComputerDesktopIcon />
                <SidebarLabel>Live Preview</SidebarLabel>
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
              <Badge color="lime">Online</Badge>
            </div>
            <Dropdown>
              <DropdownButton as={SidebarItem}>
                <span className="flex min-w-0 items-center gap-3">
                  <Avatar
                    initials="AT"
                    className="size-10 bg-[var(--apex-gold-dim)] text-[var(--apex-gold-bright)]"
                    square
                    alt=""
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm/5 font-medium text-zinc-100">atomisfat</span>
                    <span className="block truncate text-xs/5 font-normal text-[var(--apex-text-muted)]">
                      Owner · HQ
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
